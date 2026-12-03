/**
 * build-storyboard.ts — mechanical resolver for a hand-authored storyboard
 * (the "session-authored" path: an agent reads the transcript directly in
 * chat and writes scene content by hand, with no API key / model call).
 *
 * Every creative decision (scene boundaries, grammar, emotion, slots,
 * purpose, viewerFocus) lives in a per-project data file exporting `SCENES`
 * (and optionally `CAST`) — see projects/<id>/storyboard-data.ts for the
 * shape (AuthoredScene). This script's ONLY job is mechanical: find each
 * scene's `marker` phrase in the tokenized transcript, slice exact
 * contiguous word ranges from it (guaranteeing full, gap-free,
 * non-overlapping transcript coverage), and emit storyboard.json.
 *
 *   npx ts-node scripts/build-storyboard.ts --project <id-or-path>
 *   npx ts-node scripts/build-storyboard.ts --project <id> --data path/to/data.ts --out path/to/storyboard.json
 */
import * as fs from "fs";
import * as path from "path";
import { indexTranscript, makeSourceRange, sourceExcerpt, checksumText } from "../src/ai/transcriptCoverage";
import {
  getGrammarDefinition, isKnownGrammar, knownGrammarIds, missingRequiredSlots,
} from "../src/engine/grammarRegistry";
import {
  resolveAuthoredAssets, roleForAuthoredAssetSlot,
} from "../src/engine/authoredAssets";
import type { VisualTreatmentPlan } from "../src/types/storyboard";
import type { AssetManifest } from "../src/types/assets";
import { resolveAssetRequest } from "../src/engine/assetResolver";
import referenceQuality from "../config/reference-quality.json";
import { ENTRANCE_STYLES } from "../src/engine/entrancePolicy";
import { authoredCadenceIssues, authoredTransitionCapabilityIssues } from "../src/engine/visualCadence";
import { authoredStageIssues, STAGE_ANCHORS } from "../src/engine/stageAnchors";
import { backgroundImageExists } from "../src/ai/backgroundResolver";
import { resolveStableSceneIds } from "../src/engine/sceneIdentity";
import { planBuildChains } from "../src/engine/storyboardCompiler";
import { isLongVideoWordCount, minimumAuthoredScenesForWordCount } from "../src/types/chunk";
import { VISUAL_REGISTER_IDS, VISUAL_TREATMENT_MAXIMA } from "../src/ai/visualTreatmentPolicy";

const VISUAL_REGISTERS = new Set<string>(VISUAL_REGISTER_IDS);

function invalidVisualTreatmentPlan(plan: VisualTreatmentPlan | undefined): string | undefined {
  if (!plan || !plan.registerTargets || Object.keys(plan.registerTargets).length < 3 ||
      typeof plan.characterFreeTarget !== "number" ||
      !Array.isArray(plan.heroConcepts) || plan.heroConcepts.length === 0 ||
      !Array.isArray(plan.visualMotifs) || plan.visualMotifs.length === 0 ||
      !Array.isArray(plan.forbiddenRepeats) || plan.forbiddenRepeats.length === 0 ||
      !plan.usageBudgets || !Array.isArray(plan.requiredVisualModes) || plan.requiredVisualModes.length < 6 ||
      !(plan.heroCadenceSeconds > 0 && plan.heroCadenceSeconds <= 45) ||
      plan.paletteProfile !== "editorial-muted-v2") return "missing required fields";

  const modes = plan.requiredVisualModes;
  if (new Set(modes).size !== modes.length || modes.some((mode) => !VISUAL_REGISTERS.has(mode))) {
    return "requiredVisualModes must be six or more distinct visual registers, not photo treatments";
  }
  const budgets = plan.usageBudgets as unknown as Record<string, unknown>;
  for (const [key, ceiling] of Object.entries(VISUAL_TREATMENT_MAXIMA)) {
    const numericValue = Number(budgets[key]);
    if (!Number.isFinite(numericValue) || numericValue <= 0 || numericValue > ceiling) {
      return `usageBudgets.${key} must be a positive number no greater than ${ceiling}`;
    }
  }
  if (!(plan.characterFreeTarget >= 0 && plan.characterFreeTarget <= 1)) {
    return "characterFreeTarget must be between 0 and 1";
  }
  return undefined;
}

const args = process.argv.slice(2);
function getArg(flag: string, defaultVal?: string): string | undefined {
  const idx = args.indexOf(flag);
  return idx !== -1 && args[idx + 1] ? args[idx + 1] : defaultVal;
}

const projectArg = getArg("--project");
if (!projectArg) {
  console.error("❌ Cần --project <id-or-path> (folder chứa transcript.txt + storyboard-data.ts)");
  process.exit(1);
}
const projectDir = fs.existsSync(projectArg) || projectArg.includes("/") || projectArg.includes("\\")
  ? projectArg
  : path.join("projects", projectArg);

const dataPath = getArg("--data", path.join(projectDir, "storyboard-data.ts"))!;
// Lean projects narrate an edited script (script.txt: ASR errors fixed,
// repetition cut, hook first) rather than the raw transcript. Detect the
// profile from the data file's source text so the transcript can be chosen
// before the module is loaded.
const leanDeclared = fs.existsSync(dataPath)
  && /export\s+const\s+QUALITY_PROFILE\s*(?::[^=]+)?=\s*["']lean["']/.test(fs.readFileSync(dataPath, "utf8"));
const editedScriptPath = path.join(projectDir, "script.txt");
const transcriptPath = getArg("--transcript",
  leanDeclared && fs.existsSync(editedScriptPath) ? editedScriptPath : path.join(projectDir, "transcript.txt"))!;
const outPath = getArg("--out", path.join(projectDir, "storyboard.json"))!;

if (!fs.existsSync(transcriptPath)) {
  console.error(`❌ Transcript not found: ${transcriptPath}`);
  process.exit(1);
}
if (!fs.existsSync(dataPath)) {
  console.error(`❌ Storyboard data file not found: ${dataPath}`);
  process.exit(1);
}

// Route A authoring must contain concrete directorial decisions. A compact
// catalogue is fine, but using an indexed/modulo helper to manufacture props,
// poses, grammar slots, or every scene's semantic contract creates the exact
// mechanical storyboard the production policy forbids. Catch the two known
// failure shapes before loading the module or creating any downstream asset.
const authoredSource = fs.readFileSync(dataPath, "utf8");
const mechanicalAuthoringErrors: string[] = [];
if (/\b[a-zA-Z_$][\w$]*\s*%\s*[a-zA-Z_$][\w$]*/.test(authoredSource)) {
  mechanicalAuthoringErrors.push("modulo expressions are forbidden in storyboard-data.ts; author each scene's visual decision explicitly");
}
if (/\bSCENES\s*(?::[^=]+)?=\s*\w+\.map\([^\n]*=>\s*\w+\(/.test(authoredSource)) {
  mechanicalAuthoringErrors.push("SCENES cannot be produced by mapping beat rows into a generic scene helper; write explicit AuthoredScene objects with scene-specific slots, assets, poses and beats");
}
if (mechanicalAuthoringErrors.length) {
  console.error(`❌ Mechanical authoring rejected in ${dataPath}:`);
  for (const message of mechanicalAuthoringErrors) console.error(`   ${message}`);
  process.exit(1);
}

// Dynamic require (not a static import) since the data file path is only
// known at runtime — ts-node's register hook lets us require() a .ts file
// directly, same as any other CommonJS module.
const dataModule = require(path.resolve(dataPath));
const SCENES: any[] = dataModule.SCENES;
const CAST: Record<string, any> = dataModule.CAST ?? {};
const SECTIONS: any[] = dataModule.SECTIONS ?? [];
const CLAIMS: any[] = dataModule.CLAIMS ?? [];
const VISUAL_TREATMENT_PLAN: VisualTreatmentPlan | undefined = dataModule.VISUAL_TREATMENT_PLAN;
const lean = dataModule.QUALITY_PROFILE === "lean";
const VISUAL_STYLE: "panel" | "icon" | undefined = dataModule.VISUAL_STYLE;
if (VISUAL_STYLE !== undefined && VISUAL_STYLE !== "panel" && VISUAL_STYLE !== "icon") {
  console.error(`❌ VISUAL_STYLE must be "panel" or "icon" (got ${JSON.stringify(VISUAL_STYLE)})`);
  process.exit(1);
}
const SUBTITLES: boolean | undefined = dataModule.SUBTITLES;
if (lean) console.log(`Quality profile: lean (source: ${transcriptPath})`);
if (!Array.isArray(SCENES) || SCENES.length === 0) {
  console.error(`❌ ${dataPath} must export a non-empty \`SCENES\` array`);
  process.exit(1);
}

// Short id prefix for scene ids: reuse a trailing version tag from the
// project id (e.g. "...-v4" -> "v4-"), else a generic "scene-".
function defaultIdPrefix(): string {
  const base = path.basename(projectDir);
  const m = /-(v\d+[a-z0-9]*)$/i.exec(base);
  return m ? `${m[1]}-` : "scene-";
}
const idPrefix = getArg("--id-prefix", defaultIdPrefix())!;
// Existing generated storyboard IDs are stable measured-timing foreign keys.
// Preserve them during rebuilds until scenes explicitly opt into a new authored
// `id`; a CLI prefix is only a first-build migration fallback, never identity.
const priorScenes = (() => {
  if (!fs.existsSync(outPath)) return [] as Array<{ id?: string; sourceRange?: { quoteChecksum?: string } }>;
  try {
    const prior = JSON.parse(fs.readFileSync(outPath, "utf8"));
    return Array.isArray(prior.scenes) ? prior.scenes : [];
  } catch {
    return [] as Array<{ id?: string; sourceRange?: { quoteChecksum?: string } }>;
  }
})();

const transcript = fs.readFileSync(transcriptPath, "utf8").normalize("NFC");
const words = indexTranscript(transcript);
const minimumScenes = minimumAuthoredScenesForWordCount(words.length);
const longVideo = isLongVideoWordCount(words.length);

function tokenize(s: string): string[] {
  const matches = s.normalize("NFC").match(/[\p{L}\p{N}]+(?:['’\-][\p{L}\p{N}]+)*/gu) ?? [];
  return matches.map((w) => w.toLowerCase());
}

function findMarker(marker: string, fromIndex: number): number {
  const tokens = tokenize(marker);
  if (tokens.length === 0) throw new Error(`Empty marker`);
  for (let i = fromIndex; i <= words.length - tokens.length; i++) {
    let ok = true;
    for (let j = 0; j < tokens.length; j++) {
      if (words[i + j].text.toLowerCase() !== tokens[j]) { ok = false; break; }
    }
    if (ok) return i;
  }
  throw new Error(`Marker not found from word ${fromIndex}: "${marker}"`);
}

const ranges: { startWord: number; endWord: number }[] = [];
let cursor = 0;
for (let i = 0; i < SCENES.length; i++) {
  const startIdx = i === 0 ? 0 : findMarker(SCENES[i].marker, cursor);
  if (i > 0) ranges[i - 1].endWord = startIdx - 1;
  ranges.push({ startWord: startIdx, endWord: -1 });
  cursor = startIdx;
}
ranges[ranges.length - 1].endWord = words.length - 1;

// Sanity: every scene after the first must actually start where its own
// marker was found (i.e. markers must be found in transcript order).
for (let i = 0; i < ranges.length; i++) {
  if (ranges[i].endWord < ranges[i].startWord) {
    throw new Error(`Scene ${i} (${SCENES[i].marker}) has empty/invalid range ${ranges[i].startWord}-${ranges[i].endWord}`);
  }
}
const resolvedSourceRanges = ranges.map((range) => makeSourceRange(words, range.startWord, range.endWord));
const sceneIdentity = resolveStableSceneIds(SCENES, resolvedSourceRanges, priorScenes, idPrefix);
if (sceneIdentity.issues.length) {
  console.error(`❌ Scene identity errors in ${dataPath}:`);
  for (const issue of sceneIdentity.issues) console.error(`   ${issue}`);
  process.exit(1);
}

// A stable dedup key for "have we already shown this exact frame recipe?".
// Derived from decisions the author already made — deriving it does not invent
// intent, unlike the old hardcoded `semanticVisual: { subject: "cat", ... }`.
function fingerprintOf(scene: any, assets: Record<string, string>): string {
  const slots = scene.slots ?? {};
  const roleShape = Object.keys(assets).sort().map((key) =>
    /^(who|asker|answerer|anchor|actor)/.test(key) ? "actor" : "prop").join(",");
  const stageClass = String(slots.stage ?? "").includes("scenes/") ? "stage" :
    scene.photoTreatment ? "photo" : "graphic";
  return [
    scene.grammar, scene.visualRegister, scene.focalType, stageClass,
    roleShape, scene.shot ?? "medium", scene.captionTreatment ?? "none",
    scene.evidenceTreatment ?? "none", scene.photoTreatment ?? "none",
  ].join("|");
}

const authorErrors: string[] = [];
if (!lean && SCENES.length < minimumScenes) {
  authorErrors.push(
    `video: ${words.length} transcript words require at least ${minimumScenes} authored scenes ` +
    `(ceil(words/40)); found ${SCENES.length}. Split narration at semantic turns before build/TTS.`,
  );
}
if (!lean && longVideo && SECTIONS.length === 0) {
  authorErrors.push(
    `video: long-form authoring (${words.length} words; minimumScenes=${minimumScenes}) requires ordered semantic SECTIONS before chunk planning.`,
  );
}
const assetNeeds: Array<{ sceneId: string; slot: string; query: string; reason: string }> = [];
const manifestPath = path.join(process.cwd(), "public", "assets.manifest.json");
const assetManifest: AssetManifest | undefined = fs.existsSync(manifestPath)
  ? JSON.parse(fs.readFileSync(manifestPath, "utf8")) : undefined;
const assetUsage = new Map<string, number>();

if (!lean && SCENES.length >= 8) {
  const planError = invalidVisualTreatmentPlan(VISUAL_TREATMENT_PLAN);
  if (planError) {
    authorErrors.push(
      "video: export a valid VISUAL_TREATMENT_PLAN with >=3 registerTargets, " +
      "valid usage budgets, >=6 distinct register modes, heroCadenceSeconds<=45 and paletteProfile=editorial-muted-v2 " +
      `(${planError})`,
    );
  }
}

function leanFocalType(register: string): string {
  switch (register) {
    case "infographic": return "diagram";
    case "evidence": return "evidence";
    case "photo_broll": case "framebox": return "photo";
    case "visual_gag": return "visual_gag";
    case "full_tableau": return "full_scene";
    default: return "character_action";
  }
}

const scenes = SCENES.map((authored, i) => {
  let s = authored;
  const range = resolvedSourceRanges[i];
  const id = sceneIdentity.ids[i];
  const narration = s.narrationOverride ?? sourceExcerpt(transcript, words, range);
  const slots = { ...(s.slots ?? {}) };
  const fail = (msg: string) => authorErrors.push(`${id}: ${msg}`);
  // Lean: the word-count cadence cap is a proxy; scenes are cut at whole ideas
  // and judged on real frames instead. Render-capability checks still apply.
  if (!lean) authorErrors.push(...authoredCadenceIssues(id, narration, s.beats));
  authorErrors.push(...authoredTransitionCapabilityIssues(id, s.grammar, slots, s.beats));

  // ── Route A authoring contract. These are creative decisions; the builder
  // refuses to invent them. Previously they were silently absent, which made
  // every semantic gate downstream vacuous.
  if (!isKnownGrammar(s.grammar)) {
    fail(`unknown visualGrammar "${s.grammar}". Valid: ${knownGrammarIds().join(", ")}`);
  }
  if (s.entranceStyle !== undefined && !ENTRANCE_STYLES.includes(s.entranceStyle)) {
    fail(`invalid entranceStyle "${s.entranceStyle}". Valid: ${ENTRANCE_STYLES.join(", ")}`);
  }
  const definition = getGrammarDefinition(s.grammar);
  if (lean && definition) {
    // Metadata the strict gates read; derive it instead of making the author
    // invent it. None of it changes what the compiler renders.
    s = {
      ...s,
      visualRegister: s.visualRegister ?? definition.supportedRegisters[0],
      focalType: s.focalType ?? leanFocalType(definition.supportedRegisters[0]),
      semanticVisual: s.semanticVisual ?? { subject: s.viewerFocus, action: s.purpose, takeaway: s.viewerFocus },
      silentFrameTakeaway: s.silentFrameTakeaway ?? s.viewerFocus,
      focalOccupancyTarget: s.focalOccupancyTarget ?? referenceQuality.composition.minimumFocalOccupancy,
    };
  }
  if (definition) {
    for (const slot of missingRequiredSlots(definition, slots)) {
      fail(`grammar ${s.grammar} requires slot "${slot}"`);
    }
    if (!s.visualRegister) {
      fail(`missing visualRegister (supported: ${definition.supportedRegisters.join(", ")})`);
    } else if (!definition.supportedRegisters.includes(s.visualRegister)) {
      fail(`${s.grammar} does not support register "${s.visualRegister}" ` +
           `(supported: ${definition.supportedRegisters.join(", ")})`);
    }
  }
  for (const issue of authoredStageIssues(s.grammar, slots)) fail(issue);
  if ((s.grammar === "TABLEAU" || s.grammar === "DIALOGUE_QA") && slots.stage &&
      STAGE_ANCHORS[slots.stage] && !backgroundImageExists(slots.stage)) {
    fail(`stage "${slots.stage}" has no resolvable production image; build the asset manifest or supply the stage`);
  }
  const sv = s.semanticVisual;
  if (!sv?.subject?.trim() || !sv?.action?.trim() || !sv?.takeaway?.trim()) {
    fail("semanticVisual needs subject, action and takeaway — what visibly happens on screen");
  }
  if (!s.focalType) fail("missing focalType");
  if (!s.silentFrameTakeaway?.trim()) {
    fail("missing silentFrameTakeaway — what a muted viewer understands from this frame");
  }
  const minFocal = referenceQuality.composition.minimumFocalOccupancy;
  if (typeof s.focalOccupancyTarget !== "number" || s.focalOccupancyTarget < minFocal) {
    fail(`focalOccupancyTarget must be a number >= ${minFocal} (how much frame the focal fills)`);
  }

  const resolvedAssets = resolveAuthoredAssets(slots, CAST);
  const assetRequests = Object.entries(resolvedAssets).map(([slot, query]) => {
    const selection = s.assetSelections?.[slot];
    return {
      role: selection?.role ?? roleForAuthoredAssetSlot(slot),
      slot,
      query: selection?.query ?? query,
      requiredTags: selection?.requiredTags ?? [],
      preferredTags: selection?.preferredTags,
      preferredAssetId: selection?.preferredAssetId ?? query,
      lockedAssetId: selection?.lockedAssetId,
      continuityReason: selection?.continuityReason,
      allowGenerate: selection?.allowGenerate ?? false,
    };
  });
  const resolutionNotes: string[] = [];
  if (s.assetSelections && !assetManifest) fail("public/assets.manifest.json is required for semantic asset selection");
  if (assetManifest) {
    for (const request of assetRequests.filter((item) => !!s.assetSelections?.[item.slot])) {
      const result = resolveAssetRequest(request, assetManifest, undefined,
        { usage: assetUsage, maximumUses: VISUAL_TREATMENT_PLAN?.usageBudgets.maximumAssetUses });
      if (!result.asset) {
        const reason = result.unresolvedReason ?? "no compatible asset";
        fail(`asset slot ${request.slot}: ${reason}`);
        assetNeeds.push({ sceneId: id, slot: request.slot, query: request.query, reason });
        continue;
      }
      assetUsage.set(result.asset.path, (assetUsage.get(result.asset.path) ?? 0) + 1);
      resolvedAssets[request.slot] = result.asset.path;
      if (request.slot in slots) slots[request.slot] = result.asset.path;
      resolutionNotes.push(`${request.slot}: ${result.reasons?.join("; ") ?? result.asset.path}`);
    }
  }
  if (definition?.focalSource === "asset" && Object.keys(resolvedAssets).length === 0) {
    fail(`no slot resolves to a visual asset — the scene would render as text on an empty field`);
  }
  const fingerprint = fingerprintOf({ ...s, slots }, resolvedAssets);

  return {
    id,
    narration,
    purpose: s.purpose,
    emotion: s.emotion,
    entranceStyle: s.entranceStyle,
    viewerFocus: s.viewerFocus,
    visualGrammar: s.grammar,
    sourceRange: range,
    heroVisual: s.heroVisual ?? false,
    shot: s.shot,
    slots,
    visualRegister: s.visualRegister,
    semanticVisual: sv,
    focalType: s.focalType,
    silentFrameTakeaway: s.silentFrameTakeaway,
    focalOccupancyTarget: s.focalOccupancyTarget,
    characterRequired: s.characterRequired,
    photoTreatment: s.photoTreatment,
    captionTreatment: s.captionTreatment,
    evidenceTreatment: s.evidenceTreatment,
    sectionId: s.sectionId,
    claimIds: s.claimIds,
    beats: s.beats,
    visualFingerprint: fingerprint,
    assetRequests,
    resolvedAssets,
    assetResolutionNotes: resolutionNotes,
  };
});

if (VISUAL_TREATMENT_PLAN && !lean) {
  const statRatio = scenes.filter((scene) => scene.visualGrammar === "STAT_REVEAL").length / scenes.length;
  if (statRatio > VISUAL_TREATMENT_PLAN.usageBudgets.maximumStatRevealRatio) {
    authorErrors.push(`video: STAT_REVEAL ratio ${statRatio.toFixed(3)} exceeds ` +
      `${VISUAL_TREATMENT_PLAN.usageBudgets.maximumStatRevealRatio}`);
  }
  const registers = new Set(scenes.map((scene) => scene.visualRegister));
  if (registers.size < 6) authorErrors.push(`video: only ${registers.size} visual modes/registers; require at least 6`);
}

// noveltyFromPrevious: what actually changed against the previous scene's
// recipe. Computed, not asserted — an empty list is a truthful signal that the
// scene repeats its predecessor, and the register/repeat gates read it.
const withNovelty = scenes.map((scene, i) => {
  if (i === 0) return { ...scene, noveltyFromPrevious: ["opening scene"] };
  const previous = scenes[i - 1];
  const novelty: string[] = [];
  if (scene.visualGrammar !== previous.visualGrammar) novelty.push(`grammar:${scene.visualGrammar}`);
  if (scene.visualRegister !== previous.visualRegister) novelty.push(`register:${scene.visualRegister}`);
  const previousRefs = new Set(Object.values(previous.resolvedAssets));
  for (const ref of new Set(Object.values(scene.resolvedAssets))) {
    if (!previousRefs.has(ref)) novelty.push(`asset:${ref}`);
  }
  return { ...scene, noveltyFromPrevious: novelty };
});

// BUILD_UP carry chains must start from a BUILD_UP and fit one canvas.
try {
  const chains = planBuildChains(withNovelty as any);
  chains.forEach((chain, i) => {
    if (chain && chain.total > 6) authorErrors.push(`${withNovelty[i].id}: BUILD_UP chain holds ${chain.total} icons; at most 6 fit one canvas — start a new chain (drop carry)`);
  });
} catch (error) {
  authorErrors.push((error as Error).message);
}

if (authorErrors.length) {
  if (assetNeeds.length) {
    fs.writeFileSync(path.join(projectDir, "asset-needs.json"), `${JSON.stringify({ schemaVersion: 1, needs: assetNeeds }, null, 2)}\n`, "utf8");
  }
  console.error(`❌ ${authorErrors.length} authoring error(s) in ${dataPath}:\n`);
  for (const line of authorErrors) console.error(`   ${line}`);
  console.error(
    `\nRoute A now emits schemaVersion 2, so every scene must carry the semantic\n` +
    `contract the production gates read (visualRegister, semanticVisual, focalType,\n` +
    `silentFrameTakeaway, focalOccupancyTarget) plus its grammar's required slots.`
  );
  process.exit(1);
}

// Sections are chapter boundaries, not marker-sized excerpts. Resolve every
// authored marker against the complete transcript, then turn adjacent starts
// into contiguous source ranges just as scene markers do. This is deliberately
// done only after the full storyboard's ranges exist; chunk tooling must never
// slice SCENES and re-run marker resolution on a partial transcript.
const resolvedSections = SECTIONS.length
  ? (() => {
      const starts: number[] = [];
      let searchFrom = 0;
      for (const [index, section] of SECTIONS.entries()) {
        if (index === 0) {
          starts.push(0);
          continue;
        }
        const marker = String(section.sourceMarker ?? "").trim();
        if (!marker) throw new Error(`Section ${section.id ?? index} needs sourceMarker for full-transcript chunk planning.`);
        const start = findMarker(marker, searchFrom);
        starts.push(start);
        searchFrom = start + 1;
      }
      return SECTIONS.map((section, index) => ({
        ...section,
        sourceRange: makeSourceRange(words, starts[index],
          index + 1 < starts.length ? starts[index + 1] - 1 : words.length - 1),
      }));
    })()
  : [];

const storyboard = {
  schemaVersion: 2,
  transcriptChecksum: checksumText(transcript),
  promptVersion: "session-authored",
  fps: 30,
  width: 1920,
  height: 1080,
  cast: CAST,
  sections: resolvedSections,
  claims: CLAIMS.map((claim) => {
    if (!claim.sourceMarker) return claim;
    const start = findMarker(String(claim.sourceMarker), 0);
    const length = tokenize(String(claim.sourceMarker)).length;
    return { ...claim, sourceRange: makeSourceRange(words, start, start + length - 1) };
  }),
  visualTreatmentPlan: VISUAL_TREATMENT_PLAN,
  ...(lean ? { qualityProfile: "lean" as const } : {}),
  ...(VISUAL_STYLE ? { visualStyle: VISUAL_STYLE } : {}),
  ...(SUBTITLES === false ? { subtitles: false } : {}),
  authoringDecision: {
    policyVersion: lean ? "lean-v1" as const : "scene-density-v1" as const,
    transcriptWords: words.length,
    minimumScenes,
    authoredScenes: scenes.length,
    longVideo,
    sectionsRequired: !lean && longVideo,
    passed: true,
  },
  scenes: withNovelty,
};

fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, `${JSON.stringify(storyboard, null, 2)}\n`, "utf8");
console.log(`Wrote ${outPath}`);
console.log(
  `Authoring density: ${scenes.length}/${minimumScenes} scenes for ${words.length} words ` +
  `(policy ${lean ? "lean-v1: density advisory" : "scene-density-v1"}${!lean && longVideo ? "; long-video sections required" : ""})`,
);
console.log(`Scenes: ${scenes.length} | Transcript words: ${words.length} | Coverage: words 0-${words.length - 1}`);
