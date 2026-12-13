/**
 * Visual-QA contact sheets (review aid only).
 *
 * Renders a few still frames per scene (no MP4 encode, no audio) and tiles them
 * into labelled PNG sheets via scripts/contact_sheet_tile.py (Pillow).
 * Never gates; never writes into projects/<id>/ or output/<id>/.
 *
 *   npx ts-node scripts/contact-sheet.ts --project <id> [--timeline <path>]
 *     [--scene <id>[,<id>...]] [--out <dir>] [--per-scene 2] [--cols 3]
 *     [--scenes-per-sheet 6]
 *
 * Public dir: public/ holds ~770MB of audio that stills never need, so the
 * bundle is built from a temp public dir of junctions to every public/* entry
 * except audio/ (timeline.audio is dropped for stills).
 */
import { execFileSync } from "child_process";
import * as fs from "fs";
import * as path from "path";
import { projectDiagnosticsDir, projectIdOf, resolveProjectDir } from "../src/engine/projectPaths";
import { loadTimeline } from "../src/engine/loadTimeline";
import { createLinkedPublic, removeLinkedPublic } from "./linked-public";

function arg(name: string): string | undefined {
  const i = process.argv.indexOf(name);
  return i >= 0 ? process.argv[i + 1] : undefined;
}

function findCachedChromeHeadlessShell(): string | null {
  const base = path.join(
    process.env.LOCALAPPDATA || path.join(process.env.USERPROFILE || "", "AppData", "Local"),
    "ms-playwright"
  );
  if (!fs.existsSync(base)) return null;
  const candidates = fs
    .readdirSync(base)
    .filter((d) => d.startsWith("chromium_headless_shell-") || d.startsWith("chromium-"))
    .sort()
    .reverse();
  for (const dir of candidates) {
    for (const exe of [
      path.join(base, dir, "chrome-headless-shell-win64", "chrome-headless-shell.exe"),
      path.join(base, dir, "chrome-win64", "chrome.exe"),
      path.join(base, dir, "chrome-win", "chrome.exe"),
    ]) {
      if (fs.existsSync(exe)) return exe;
    }
  }
  return null;
}

function pickFrames(start: number, dur: number, n: number): number[] {
  const fr = n <= 1 ? [0.5] : n === 2 ? [0.45, 0.92] : Array.from({ length: n }, (_, i) => 0.3 + (0.62 * i) / (n - 1));
  return fr.map((f) => start + Math.max(0, Math.min(dur - 1, Math.round(dur * f))));
}

async function main() {
  const t0 = Date.now();
  const project = arg("--project");
  if (!project && !arg("--timeline")) throw new Error("--project <id> or --timeline <path> required");
  const projectDir = project ? resolveProjectDir(project) : undefined;
  const timelinePath = path.resolve(arg("--timeline") ?? path.join(projectDir!, "timeline.json"));
  const id = projectIdOf(projectDir ?? path.dirname(timelinePath));
  const outDir = path.resolve(arg("--out") ?? path.join(projectDiagnosticsDir(id), "contact"));
  const perScene = Math.max(1, Number(arg("--per-scene") ?? 2));
  const cols = Math.max(1, Number(arg("--cols") ?? 3));
  const perSheet = Math.max(1, Number(arg("--scenes-per-sheet") ?? 6));
  const only = arg("--scene")?.split(",").map((s) => s.trim()).filter(Boolean);

  const raw = JSON.parse(fs.readFileSync(timelinePath, "utf-8"));
  const scenes: any[] = raw.scenes ?? [];
  if (!scenes.length) throw new Error("timeline has no scenes[]");
  if (only) {
    const missing = only.filter((s) => !scenes.some((x) => x.id === s));
    if (missing.length) throw new Error(`unknown scene id(s): ${missing.join(", ")}`);
  }

  // Mirror render.ts: availablePoses + single loadTimeline compile point.
  const availablePoses = new Set<string>();
  const charDir = path.join(process.cwd(), "public", "assets", "characters");
  const genCharDir = path.join(process.cwd(), "public", "generated-assets", "characters");
  if (fs.existsSync(charDir)) for (const f of fs.readdirSync(charDir)) if (f.endsWith(".svg")) availablePoses.add(`characters/${f.slice(0, -4)}`);
  if (fs.existsSync(genCharDir)) for (const f of fs.readdirSync(genCharDir)) if (f.endsWith(".png")) availablePoses.add(`characters/${f.slice(0, -4)}`);
  const { timeline } = loadTimeline(raw, availablePoses);
  const stillTimeline = { ...timeline, audio: undefined };

  // Temp public dir of links, without audio/ (see linked-public.ts).
  const tmpPublic = createLinkedPublic();

  try {
  const { bundle } = require("@remotion/bundler");
  const { renderStill, selectComposition, openBrowser } = require("@remotion/renderer");
  const tb = Date.now();
  const serveUrl: string = await bundle({
    entryPoint: path.resolve("src/index.ts"),
    publicDir: tmpPublic,
  });
  const bundleMs = Date.now() - tb;
  console.log(`bundle: ${(bundleMs / 1000).toFixed(1)}s`);

  const browserExecutable = findCachedChromeHeadlessShell();
  // Long timelines (30 min, ~185 scenes) take >30s (Remotion's default) to
  // evaluate on a busy machine; the browser-setup timeout is not a quality gate.
  // One shared headless browser for every still: without it renderStill opens
  // (and closes) a new browser per frame, ~30s/still on a busy machine.
  // Connecting can exceed Remotion's 25s on a busy machine right after a long
  // bundle; one retry instead of failing the whole contact step.
  const launch = () => openBrowser("chrome", { browserExecutable: browserExecutable ?? null });
  const browser = await launch().catch((err: unknown) => {
    console.warn(`openBrowser failed (${(err as Error).message.split("\n")[0]}), retrying once…`);
    return launch();
  });
  const common = { serveUrl, browserExecutable: browserExecutable ?? undefined, inputProps: { timeline: stillTimeline }, timeoutInMilliseconds: 120_000, puppeteerInstance: browser };
  const composition = await selectComposition({ ...common, id: "CatExplainer" });

  const stillsDir = path.join(outDir, "stills");
  fs.mkdirSync(stillsDir, { recursive: true });
  const fps = timeline.fps;
  const mmss = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

  const index: any[] = [];
  const meta = scenes.map((sc, i) => ({
    id: sc.id as string,
    index: i + 1,
    startSec: sc.startFrame / fps,
    endSec: (sc.startFrame + sc.durationFrames) / fps,
    startLabel: mmss(sc.startFrame / fps),
    endLabel: mmss((sc.startFrame + sc.durationFrames) / fps),
    narration: String(sc.narration ?? ""),
    stills: Array.from({ length: perScene }, (_, n) => `stills/${sc.id}_${n + 1}.png`),
  }));

  const toRender = meta.filter((m) => !only || only.includes(m.id));
  let rendered = 0;
  const tr = Date.now();
  for (const m of toRender) {
    const sc = scenes.find((s) => s.id === m.id);
    const frames = pickFrames(sc.startFrame, sc.durationFrames, perScene);
    for (let n = 0; n < frames.length; n++) {
      const frame = Math.min(frames[n], timeline.durationInFrames - 1);
      await renderStill({
        ...common,
        composition,
        frame,
        scale: 0.5,
        imageFormat: "png",
        output: path.join(outDir, m.stills[n]),
        overwrite: true,
      });
      rendered++;
    }
    console.log(`  ${m.id} ✓`);
  }
  const renderMs = Date.now() - tr;
  await browser.close({ silent: true }).catch(() => undefined);

  // Sheets come from every scene whose stills exist on disk.
  const have = meta.filter((m) => m.stills.every((s) => fs.existsSync(path.join(outDir, s))));
  for (let i = 0; i < have.length; i += perSheet) {
    index.push({ sheet: `sheet-${String(i / perSheet + 1).padStart(2, "0")}.png`, scenes: have.slice(i, i + perSheet) });
  }
  const indexPath = path.join(outDir, "index.json");
  fs.writeFileSync(
    indexPath,
    JSON.stringify(
      index.map((s) => ({
        sheet: s.sheet,
        scenes: s.scenes.map(({ id, index: ix, startSec, endSec, narration, stills }: any) => ({ id, index: ix, startSec, endSec, narration, stills })),
      })),
      null,
      2
    )
  );
  const py = path.join(__dirname, "contact_sheet_tile.py");
  execFileSync("py", ["-3.11", py, indexPath, String(cols)], { stdio: "inherit" });

  const total = Date.now() - t0;
  console.log(
    `\nContact sheets: ${outDir}\n` +
      `total ${(total / 1000).toFixed(1)}s | bundle ${(bundleMs / 1000).toFixed(1)}s | ${rendered} stills in ${(renderMs / 1000).toFixed(1)}s` +
      (rendered ? ` (${(renderMs / rendered / 1000).toFixed(2)}s/still)` : "")
  );
  } finally {
    removeLinkedPublic(tmpPublic);
  }
  process.exit(0);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
