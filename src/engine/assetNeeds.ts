// ============================================================
// assetNeeds.ts — which authored refs have no production art yet, and what
// file would satisfy each one.
//
// Pure (no fs, no network) so it can be unit-tested and shared by the
// generator (scripts/generate-assets.ts) and the lean pipeline. The caller
// passes the alias maps from public/assets.manifest.json.
//
// Only refs the generator can actually draw are "generatable":
//   characters/<name>                  → generated-assets/characters/<name>.png
//   finance|props|people|ui/<name>     → generated-assets/icons/<cat>-<name-with-hyphens>.png
// Stage refs (assets/scenes/x.svg) are reported but never auto-drawn: a stage
// also needs hand-placed anchors in stageAnchors.ts, which an image model
// cannot supply. Photos, evidence art and real paths are out of scope.
// ============================================================

import { resolveAuthoredAssets, type StoryboardCast } from "./authoredAssets";

export const ICON_CATEGORIES = ["finance", "props", "people", "ui"] as const;
export type IconCategory = typeof ICON_CATEGORIES[number];

export type AssetTarget =
  | { kind: "icon"; ref: string; category: IconCategory; name: string; relativePath: string }
  | { kind: "character"; ref: string; name: string; relativePath: string };

export type AssetNeed = AssetTarget & {
  /** Scenes (authored order, 1-based "scene-NNN" labels) that use the ref. */
  scenes: string[];
  /** Author-supplied description from ASSET_BRIEFS, if any. */
  brief?: string;
};

export type AssetNeedReport = {
  generatable: AssetNeed[];
  /** Missing stage refs: need a background plus anchors, drawn by hand. */
  manualStages: Array<{ ref: string; scenes: string[] }>;
  /** Missing refs that match no known naming scheme (typos, retired paths). */
  unknown: Array<{ ref: string; scenes: string[] }>;
};

const NAME = /^[a-z0-9]+(?:_[a-z0-9]+)*$/;
const HAS_EXTENSION = /\.(?:png|jpe?g|webp|gif|svg)$/i;

/** Map one logical ref to the production file the generator should create. */
export function classifyAssetRef(ref: string): AssetTarget | "stage" | undefined {
  const value = ref.trim();
  if (/^(?:assets\/)?scenes\/[a-z0-9_]+(?:\.svg)?$/.test(value)) return "stage";
  if (HAS_EXTENSION.test(value)) return undefined;
  const slash = value.indexOf("/");
  if (slash < 0 || value.indexOf("/", slash + 1) >= 0) return undefined;
  const category = value.slice(0, slash);
  const name = value.slice(slash + 1);
  if (!NAME.test(name)) return undefined;
  if (category === "characters") {
    return { kind: "character", ref: value, name, relativePath: `generated-assets/characters/${name}.png` };
  }
  if ((ICON_CATEGORIES as readonly string[]).includes(category)) {
    return {
      kind: "icon",
      ref: value,
      category: category as IconCategory,
      name,
      relativePath: `generated-assets/icons/${category}-${name.replace(/_/g, "-")}.png`,
    };
  }
  return undefined;
}

/** Every renderable asset ref an authored storyboard names, with the scenes using it. */
export function collectAuthoredAssetRefs(
  scenes: Array<{ slots?: Record<string, string>; beats?: Array<{ targetAssetId?: string }> }>,
  cast: StoryboardCast = {},
): Map<string, string[]> {
  const refs = new Map<string, string[]>();
  const add = (ref: string | undefined, sceneLabel: string) => {
    const value = ref?.trim();
    if (!value) return;
    const list = refs.get(value) ?? [];
    if (!list.includes(sceneLabel)) list.push(sceneLabel);
    refs.set(value, list);
  };
  for (const member of Object.values(cast)) add(member?.src, "CAST");
  scenes.forEach((scene, index) => {
    const label = `scene-${String(index + 1).padStart(3, "0")}`;
    for (const value of Object.values(resolveAuthoredAssets(scene.slots ?? {}, cast))) add(value, label);
    for (const beat of scene.beats ?? []) add(beat.targetAssetId, label);
  });
  return refs;
}

/**
 * A ref is missing when the selected style cannot resolve it. Base aliases
 * are consulted too only to keep stage detection honest; a ref with base art
 * but no style art is still missing for that style.
 */
export function findMissingAssets(
  refs: Map<string, string[]>,
  styleAliases: Record<string, string>,
  briefs: Record<string, string> = {},
): AssetNeedReport {
  const report: AssetNeedReport = { generatable: [], manualStages: [], unknown: [] };
  for (const [ref, scenes] of refs) {
    if (styleAliases[ref]) continue;
    // Real paths (photos, evidence art) are checked elsewhere by ASSET_EXISTS.
    if (HAS_EXTENSION.test(ref) && !ref.startsWith("assets/scenes/")) continue;
    const target = classifyAssetRef(ref);
    if (target === "stage") report.manualStages.push({ ref, scenes });
    else if (target) report.generatable.push({ ...target, scenes, ...(briefs[ref] ? { brief: briefs[ref] } : {}) });
    else report.unknown.push({ ref, scenes });
  }
  return report;
}

/** Human words for a ref name: "riot_police" → "riot police". */
export function assetSubject(target: AssetTarget): string {
  return target.name.replace(/^cat_/, "").replace(/_/g, " ");
}

/**
 * Prompt for one asset. The reference images sent alongside carry the actual
 * look; the text pins subject, framing and the chroma background that the
 * post-processor keys out.
 */
export function buildAssetPrompt(target: AssetTarget, brief?: string): string {
  const subject = brief?.trim() || assetSubject(target);
  const shared = [
    "Match the attached reference images exactly: same flat 2D illustration style, same line weight,",
    "same colour palette and saturation, same level of detail and shading.",
    "Background: one flat pure green colour (#00FF00) filling the whole canvas, no gradient, no floor, no shadow, no border.",
    "Do not use that green anywhere on the subject.",
    "No text, letters, numbers, logos, watermarks or real people.",
  ];
  if (target.kind === "character") {
    return [
      `Draw the same cartoon cat character as in the references, now as: ${subject}.`,
      "Full body, standing, facing the viewer at a slight three-quarter angle, centred,",
      "the costume and props tell the role; keep the cat's head, face and body proportions identical to the references.",
      ...shared,
    ].join(" ");
  }
  return [
    `Draw a single icon of: ${subject}.`,
    "One object only, centred, filling about 80% of the canvas, readable at small size.",
    ...shared,
  ].join(" ");
}
