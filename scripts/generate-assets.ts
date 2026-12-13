/**
 * generate-assets.ts — draw production art that a storyboard names but the
 * selected style does not have yet, then rebuild the manifest.
 *
 *   npx ts-node scripts/generate-assets.ts --project <id> [--dry-run]
 *   npx ts-node scripts/generate-assets.ts --ref props/fire --brief "a burning car" [--force]
 *
 * What counts as missing, and which file satisfies it: src/engine/assetNeeds.ts.
 * Icons (finance|props|people|ui/<name>) and characters (characters/<name>)
 * are drawn by an image model with existing art of the same style attached as
 * references, keyed off a flat green background (scripts/asset_chroma_key.py),
 * and written STYLE-LOCAL to public/styles/<ASSET_STYLE>/generated-assets/.
 * Missing stages are only reported: they also need anchors in stageAnchors.ts.
 *
 * Optional per-project descriptions: `export const ASSET_BRIEFS = { "props/fire": "a burning car" }`
 * in storyboard-data.ts. Without one the ref name is the subject.
 *
 * Provenance (ref, model, prompt, references, hashes) is appended to
 * public/styles/<style>/generated-assets/auto-generated.json. Raw model output
 * stays in diagnostics/asset-gen/<style>/ for review.
 *
 * Env: AISTUDIO_API_KEY (or GEMINI_API_KEY / GOOGLE_API_KEY),
 *      ASSET_IMAGE_MODEL (default gemini-2.5-flash-image),
 *      ASSET_IMAGE_ENDPOINT (default Google AI Studio generateContent; "{model}" is substituted).
 *
 * Exit: 0 when nothing generatable is left missing, 1 otherwise (lean stops
 * before TTS instead of failing at compile with UNRESOLVED_ASSET).
 */
import * as crypto from "crypto";
import * as fs from "fs";
import * as path from "path";
import { resolveProjectDir } from "../src/engine/projectPaths";
import { spawnSync } from "child_process";
import { loadLocalEnvironment } from "./load-env";
import {
  buildAssetPrompt,
  classifyAssetRef,
  collectAuthoredAssetRefs,
  findMissingAssets,
  type AssetNeed,
  type AssetTarget,
} from "../src/engine/assetNeeds";
import { requestedAssetStyle, type AssetStyle } from "../src/engine/assetStyle";

loadLocalEnvironment();

const argv = process.argv.slice(2);
const flag = (name: string) => argv.includes(name);
function values(name: string): string[] {
  const out: string[] = [];
  argv.forEach((value, index) => { if (value === name && argv[index + 1]) out.push(argv[index + 1]); });
  return out.flatMap((value) => value.split(",")).map((value) => value.trim()).filter(Boolean);
}
const single = (name: string) => values(name)[0];

const publicDir = path.join(process.cwd(), "public");
const manifestPath = path.join(publicDir, "assets.manifest.json");
const DEFAULT_ENDPOINT = "https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent";
const CANVAS = { width: 1254, height: 1254 };
const MAX_ATTEMPTS = 3;

/** Existing art the model copies the look from. Hand-picked on-model files first. */
const REFERENCE_PREFERENCES: Record<AssetTarget["kind"], string[]> = {
  character: ["cat_police.png", "cat_teacher.png", "cat_worker.png", "cat_business.png", "cat_mom.png"],
  icon: ["finance-money.png", "props-speech-bubble.png", "finance-house.png", "finance-wallet.png", "people-person.png"],
};

function styleAliases(style: AssetStyle): Record<string, string> {
  const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
  return manifest.styleAliases?.[style] ?? {};
}

function referenceImages(style: AssetStyle, target: AssetTarget): string[] {
  const dir = path.join(publicDir, "styles", style, "generated-assets", target.kind === "character" ? "characters" : "icons");
  if (!fs.existsSync(dir)) return [];
  const own = path.basename(target.relativePath);
  const available = fs.readdirSync(dir).filter((file) => file.endsWith(".png") && file !== own);
  const preferred = REFERENCE_PREFERENCES[target.kind].filter((file) => available.includes(file));
  const fallback = available.filter((file) => !preferred.includes(file)).sort();
  return [...preferred, ...fallback].slice(0, 3).map((file) => path.join(dir, file));
}

function apiKey(): string | undefined {
  return process.env.AISTUDIO_API_KEY || process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
}

async function drawImage(prompt: string, references: string[], model: string, key: string): Promise<Buffer> {
  const endpoint = (process.env.ASSET_IMAGE_ENDPOINT || DEFAULT_ENDPOINT).replace("{model}", model);
  const parts: any[] = references.map((file) => ({
    inlineData: { mimeType: "image/png", data: fs.readFileSync(file).toString("base64") },
  }));
  parts.push({ text: prompt });
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "content-type": "application/json", "x-goog-api-key": key },
    body: JSON.stringify({
      contents: [{ role: "user", parts }],
      generationConfig: { responseModalities: ["IMAGE"] },
    }),
  });
  const text = await response.text();
  if (!response.ok) {
    let message = text.slice(0, 300);
    try { message = JSON.parse(text).error?.message ?? message; } catch { /* keep raw */ }
    // Never echo the key back, even if the provider quotes it.
    throw Object.assign(new Error(`${response.status} ${message.split(key).join("<key>")}`), { status: response.status });
  }
  const body = JSON.parse(text);
  for (const candidate of body.candidates ?? []) {
    for (const part of candidate.content?.parts ?? []) {
      const data = part.inlineData?.data ?? part.inline_data?.data;
      if (data) return Buffer.from(data, "base64");
    }
  }
  const reason = body.candidates?.[0]?.finishReason ?? body.promptFeedback?.blockReason ?? "no image in response";
  throw new Error(`model returned no image (${reason})`);
}

function sha256(file: string): string {
  return crypto.createHash("sha256").update(fs.readFileSync(file)).digest("hex");
}

function recordProvenance(style: AssetStyle, entry: Record<string, unknown>): void {
  const file = path.join(publicDir, "styles", style, "generated-assets", "auto-generated.json");
  const payload = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")) : { schemaVersion: 1, assets: {} };
  payload.assets[String(entry.file)] = entry;
  fs.writeFileSync(file, `${JSON.stringify(payload, null, 2)}\n`, "utf8");
}

async function generateOne(need: AssetTarget & { brief?: string }, style: AssetStyle, model: string, key: string): Promise<void> {
  const references = referenceImages(style, need);
  const prompt = buildAssetPrompt(need, need.brief);
  const output = path.join(publicDir, "styles", style, need.relativePath);
  const rawDir = path.join("diagnostics", "asset-gen", style);
  fs.mkdirSync(rawDir, { recursive: true });
  fs.mkdirSync(path.dirname(output), { recursive: true });
  const raw = path.join(rawDir, `${path.basename(need.relativePath, ".png")}.raw.png`);

  let lastError = "";
  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    try {
      fs.writeFileSync(raw, await drawImage(prompt, references, model, key));
    } catch (error: any) {
      lastError = error.message;
      // Auth/quota/model errors will not fix themselves on retry.
      if ([400, 401, 403, 404].includes(error.status)) break;
      continue;
    }
    const keyed = spawnSync("python", [
      path.join("scripts", "asset_chroma_key.py"),
      "--input", raw, "--output", output,
      "--width", String(CANVAS.width), "--height", String(CANVAS.height),
      "--references", ...references,
    ], { encoding: "utf8", env: { ...process.env, PYTHONIOENCODING: "utf-8" } });
    if (keyed.status === 0) {
      recordProvenance(style, {
        ref: need.ref,
        file: path.relative(publicDir, output).replace(/\\/g, "/"),
        kind: need.kind,
        brief: need.brief ?? null,
        prompt,
        model,
        references: references.map((file) => path.relative(publicDir, file).replace(/\\/g, "/")),
        rawSha256: sha256(raw),
        sha256: sha256(output),
        generatedAt: new Date().toISOString(),
      });
      console.log(`   ✓ ${need.ref} → ${path.relative(process.cwd(), output)} (attempt ${attempt})`);
      return;
    }
    lastError = (keyed.stdout || keyed.stderr || "chroma key failed").trim();
  }
  throw new Error(`${need.ref}: ${lastError}`);
}

function loadProject(project: string): { refs: Map<string, string[]>; briefs: Record<string, string> } {
  const dataPath = path.join(resolveProjectDir(project), "storyboard-data.ts");
  if (!fs.existsSync(dataPath)) throw new Error(`${dataPath} not found`);
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const data = require(dataPath);
  if (!Array.isArray(data.SCENES)) throw new Error(`${dataPath} must export SCENES`);
  return { refs: collectAuthoredAssetRefs(data.SCENES, data.CAST ?? {}), briefs: data.ASSET_BRIEFS ?? {} };
}

function printList(title: string, items: Array<{ ref: string; scenes: string[] }>): void {
  if (!items.length) return;
  console.log(title);
  for (const item of items) console.log(`   - ${item.ref}  (${item.scenes.slice(0, 4).join(", ")}${item.scenes.length > 4 ? ", …" : ""})`);
}

async function main(): Promise<void> {
  const style = requestedAssetStyle(single("--style") ?? process.env.ASSET_STYLE);
  const model = single("--model") ?? process.env.ASSET_IMAGE_MODEL ?? "gemini-2.5-flash-image";
  const project = single("--project");
  const explicitRefs = values("--ref");
  const brief = single("--brief");
  const force = flag("--force");
  const dryRun = flag("--dry-run");
  if (!project && !explicitRefs.length) throw new Error("--project <id> or --ref <ref>[,<ref>] required");
  if (brief && explicitRefs.length !== 1) throw new Error("--brief needs exactly one --ref");
  if (force && !explicitRefs.length) throw new Error("--force redraws existing art and needs explicit --ref (it changes every video that uses the ref)");

  let needs: AssetNeed[] = [];
  if (project) {
    const { refs, briefs } = loadProject(project);
    const report = findMissingAssets(refs, styleAliases(style), briefs);
    needs = report.generatable;
    printList(`⚠️  Missing stages (draw by hand + add anchors in stageAnchors.ts, see /add-asset):`, report.manualStages);
    printList(`⚠️  Unknown refs (not an icon/character name — typo or retired path?):`, report.unknown);
  }
  for (const ref of explicitRefs) {
    const target = classifyAssetRef(ref);
    if (!target || target === "stage") throw new Error(`${ref}: only characters/<name> and finance|props|people|ui/<name> can be generated`);
    const exists = Boolean(styleAliases(style)[ref]);
    if (exists && !force) { console.log(`   = ${ref} already has ${style} art (pass --force to redraw)`); continue; }
    needs = needs.filter((need) => need.ref !== ref);
    needs.push({ ...target, scenes: ["--ref"], ...(brief ? { brief } : {}) });
  }

  if (!needs.length) {
    console.log(`✅ No missing icon/character art for style ${style}.`);
    return;
  }
  printList(`🎨 ${needs.length} asset(s) to draw for style ${style}:`, needs);
  if (dryRun) {
    for (const need of needs) console.log(`\n[${need.ref}] → ${path.join("public", "styles", style, need.relativePath)}\n${buildAssetPrompt(need, need.brief)}`);
    process.exitCode = 1;
    return;
  }

  const key = apiKey();
  if (!key) {
    console.error(`\n❌ No image API key (AISTUDIO_API_KEY / GEMINI_API_KEY / GOOGLE_API_KEY in .env).`);
    console.error(`   Add the art by hand (/add-asset) or set a key and re-run; lean can skip this with --no-auto-assets.`);
    process.exitCode = 1;
    return;
  }

  const failures: string[] = [];
  let drawn = 0;
  for (const need of needs) {
    try {
      await generateOne(need, style, model, key);
      drawn++;
    } catch (error: any) {
      failures.push(error.message);
      console.error(`   ✗ ${error.message}`);
      // A rejected key or unknown model fails every asset the same way.
      if (/\b(401|403|404)\b/.test(error.message)) break;
    }
  }
  if (drawn > 0) {
    const build = spawnSync("npx", ["ts-node", "scripts/build-asset-manifest.ts"], { stdio: "inherit", shell: true });
    if (build.status !== 0) throw new Error("npm run build-assets failed after generating assets");
    console.log(`\n🖼  Review the new art before publishing: diagnostics/asset-gen/${style}/ (raw) and public/styles/${style}/generated-assets/.`);
  }
  if (drawn < needs.length) {
    console.error(`\n❌ ${needs.length - drawn} asset(s) still missing. Fix the cause (key, model, prompt via ASSET_BRIEFS) or add them with /add-asset.`);
    process.exitCode = 1;
  }
}

main().catch((error) => {
  console.error(`❌ ${error.message}`);
  process.exitCode = 1;
});
