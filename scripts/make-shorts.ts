// Cut vertical promo Shorts from a rendered long video.
//
//   npm run shorts -- --project <id> --list          # scenes with times, to pick from
//   npm run shorts -- --project <id> [--only a,b]    # render projects/<id>/shorts.ts
//
// The picks are hand-authored in projects/<id>/shorts.ts (Route A — no
// automatic scoring). Cuts land on compiled scene boundaries, so a short never
// starts or ends mid-word. Output: output/<id>/shorts/<short-id>.mp4, 1080×1920.

import * as fs from "fs";
import * as os from "os";
import * as path from "path";
import { projectIdOf, projectOutputDir, resolveProjectDir } from "../src/engine/projectPaths";
import { spawnSync } from "child_process";
import {
  planShorts,
  ShortPlan,
  ShortSpec,
  TimelineSceneLike,
  wrapText,
} from "../src/engine/shortsPlan";
import { shortsFontFile, timelineLanguage, wrapsPerCharacter } from "../src/engine/scriptFonts";

const ROOT = path.resolve(__dirname, "..");
const ffmpegPath = require("@ffmpeg-installer/ffmpeg").path as string;
const ffprobePath = require("@ffprobe-installer/ffprobe").path as string;

const W = 1080;
const H = 1920;
const FG_H = Math.round((W * 9) / 16 / 2) * 2; // 608: the 16:9 frame at full width
const FG_Y = Math.round((H - FG_H) / 2 / 2) * 2; // vertically centred
const HOOK_SIZE = 84;
const HOOK_LINE = 112;
const CTA_SIZE = 62;
const CTA_LINE = 76;
const CTA_SECONDS = 4;
const DEFAULT_CTA = "Full video on the channel";

function arg(name: string): string | undefined {
  const i = process.argv.indexOf(`--${name}`);
  return i >= 0 ? process.argv[i + 1] : undefined;
}

function fmtTime(seconds: number): string {
  const tenths = Math.round(seconds * 10);
  const m = Math.floor(tenths / 600);
  const s = (tenths - m * 600) / 10;
  return `${String(m).padStart(2, "0")}:${s.toFixed(1).padStart(4, "0")}`;
}

/** Path inside a filtergraph option: forward slashes, escaped drive colon. */
function filterPath(p: string): string {
  return p.replace(/\\/g, "/").replace(/:/g, "\\:");
}

function probeDuration(file: string): number {
  const out = spawnSync(ffprobePath, [
    "-v", "error", "-show_entries", "format=duration", "-of", "default=nw=1:nk=1", file,
  ], { encoding: "utf8" });
  if (out.status !== 0) throw new Error(`ffprobe failed on ${file}: ${out.stderr}`);
  return Number(out.stdout.trim());
}

function drawLines(
  lines: string[], workDir: string, tag: string, font: string, size: number, lineHeight: number,
  top: number, color: string, enable?: string,
): string[] {
  return lines.map((line, i) => {
    const file = path.join(workDir, `${tag}-${i}.txt`);
    fs.writeFileSync(file, line, "utf8");
    const opts = [
      `fontfile='${filterPath(font)}'`,
      `textfile='${filterPath(file)}'`,
      // Hooks carry "18%"-style text; % would otherwise start an expansion.
      "expansion=none",
      `fontsize=${size}`,
      `fontcolor=${color}`,
      "borderw=7",
      "bordercolor=black@0.9",
      "x=(w-text_w)/2",
      `y=${top + i * lineHeight}`,
    ];
    if (enable) opts.push(`enable='${enable}'`);
    return `drawtext=${opts.join(":")}`;
  });
}

function buildFilter(plan: ShortPlan, workDir: string, lang?: string): string {
  const parts: string[] = [];
  const n = plan.segments.length;
  plan.segments.forEach((seg, i) => {
    const fade = Math.min(0.04, seg.durationSeconds / 4);
    parts.push(`[${i}:v]setpts=PTS-STARTPTS,fps=30[v${i}]`);
    parts.push(
      `[${i}:a]asetpts=PTS-STARTPTS,afade=t=in:d=${fade},` +
      `afade=t=out:st=${(seg.durationSeconds - fade).toFixed(3)}:d=${fade}[a${i}]`,
    );
  });
  const inputs = plan.segments.map((_, i) => `[v${i}][a${i}]`).join("");
  parts.push(`${inputs}concat=n=${n}:v=1:a=1[cv][ca]`);
  parts.push("[cv]split[bgsrc][fgsrc]");
  parts.push(
    // Skip the bottom band of the frame: the burned-in subtitle would blur
    // into a dark smear across the backdrop.
    `[bgsrc]crop=iw:ih*0.7:0:0,scale=${W}:${H}:force_original_aspect_ratio=increase,crop=${W}:${H},` +
    "gblur=sigma=28,eq=brightness=-0.18:saturation=0.8[bg]",
  );
  parts.push(`[fgsrc]scale=${W}:${FG_H}[fg]`);

  // Hook/CTA font must cover the video's script (Segoe has no CJK glyphs).
  const font = shortsFontFile(lang);
  if (!fs.existsSync(font)) throw new Error(`Font ${font} for language "${lang}" not found on this machine.`);
  const perChar = wrapsPerCharacter(lang);
  const hookLines = wrapText(plan.hook, 20, 2, perChar);
  const hookTop = FG_Y - 56 - hookLines.length * HOOK_LINE;
  const ctaLines = wrapText(plan.cta, 26, 2, perChar);
  const ctaTop = FG_Y + FG_H + 64;
  const ctaStart = Math.max(0, plan.totalSeconds - CTA_SECONDS).toFixed(2);
  const text = [
    ...drawLines(hookLines, workDir, "hook", font, HOOK_SIZE, HOOK_LINE, hookTop, "white"),
    ...drawLines(ctaLines, workDir, "cta", font, CTA_SIZE, CTA_LINE, ctaTop, "0xFFD84D", `gte(t\\,${ctaStart})`),
  ];
  parts.push(`[bg][fg]overlay=0:${FG_Y},${text.join(",")}[outv]`);
  return parts.join(";\n");
}

function renderShort(plan: ShortPlan, video: string, outDir: string, lang?: string): string {
  const workDir = fs.mkdtempSync(path.join(os.tmpdir(), `short-${plan.id}-`));
  try {
    const filterFile = path.join(workDir, "filter.txt");
    fs.writeFileSync(filterFile, buildFilter(plan, workDir, lang), "utf8");
    const outFile = path.join(outDir, `${plan.id}.mp4`);
    const args = ["-y", "-hide_banner", "-loglevel", "error"];
    for (const seg of plan.segments) {
      args.push("-ss", seg.startSeconds.toFixed(3), "-t", seg.durationSeconds.toFixed(3), "-i", video);
    }
    args.push(
      "-filter_complex_script", filterFile,
      "-map", "[outv]", "-map", "[ca]",
      "-c:v", "libx264", "-preset", "medium", "-crf", "20", "-pix_fmt", "yuv420p", "-r", "30",
      "-c:a", "aac", "-b:a", "192k", "-ar", "48000",
      "-movflags", "+faststart",
      outFile,
    );
    const result = spawnSync(ffmpegPath, args, { encoding: "utf8" });
    if (result.status !== 0) {
      throw new Error(`ffmpeg failed for ${plan.id}:\n${result.stderr}`);
    }
    return outFile;
  } finally {
    fs.rmSync(workDir, { recursive: true, force: true });
  }
}

function main() {
  const projectArg = arg("project");
  if (!projectArg) {
    console.error("Usage: npm run shorts -- --project <id> [--list] [--only a,b]");
    process.exit(1);
  }
  const projectDir = resolveProjectDir(projectArg, ROOT);
  const project = projectIdOf(projectDir, ROOT);
  const timelinePath = path.join(projectDir, "timeline.json");
  if (!fs.existsSync(timelinePath)) {
    throw new Error(`${timelinePath} not found — run npm run lean first.`);
  }
  const timeline = JSON.parse(fs.readFileSync(timelinePath, "utf8")) as {
    fps: number; durationInFrames: number; scenes: TimelineSceneLike[];
  };
  const fps = timeline.fps;

  if (process.argv.includes("--list")) {
    for (const scene of timeline.scenes) {
      const start = scene.startFrame / fps;
      const dur = scene.durationFrames / fps;
      const text = (scene.narration ?? "").replace(/\s+/g, " ");
      console.log(`${scene.id.padEnd(16)} ${fmtTime(start)}  ${dur.toFixed(1).padStart(5)}s  ${text}`);
    }
    return;
  }

  const shortsFile = path.join(projectDir, "shorts.ts");
  if (!fs.existsSync(shortsFile)) {
    throw new Error(`${shortsFile} not found — author it first (see CLAUDE.md "Shorts").`);
  }
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const mod = require(shortsFile) as { SHORTS?: ShortSpec[]; SHORTS_CTA?: string };
  if (!Array.isArray(mod.SHORTS) || mod.SHORTS.length === 0) {
    throw new Error(`${shortsFile} must export a non-empty SHORTS array.`);
  }

  const video = path.join(projectOutputDir(project, ROOT), "video.mp4");
  if (!fs.existsSync(video)) {
    throw new Error(`${video} not found — render the long video first.`);
  }
  // The cuts are computed from timeline.json; they are only valid against the
  // render made from that same timeline.
  const videoSeconds = probeDuration(video);
  const timelineSeconds = timeline.durationInFrames / fps;
  if (Math.abs(videoSeconds - timelineSeconds) > 0.5) {
    throw new Error(
      `video.mp4 is ${videoSeconds.toFixed(1)}s but timeline.json is ${timelineSeconds.toFixed(1)}s — ` +
      "the render is stale; re-render before cutting shorts.",
    );
  }
  if (fs.statSync(timelinePath).mtimeMs > fs.statSync(video).mtimeMs) {
    console.warn("⚠️  timeline.json is newer than video.mp4 — if scenes changed, re-render first.");
  }

  const only = arg("only")?.split(",").map((s) => s.trim()).filter(Boolean);
  const plans = planShorts(mod.SHORTS, timeline.scenes, fps, mod.SHORTS_CTA ?? DEFAULT_CTA)
    .filter((plan) => !only || only.includes(plan.id));
  if (only) {
    const missing = only.filter((id) => !plans.some((plan) => plan.id === id));
    if (missing.length) throw new Error(`Unknown short id(s): ${missing.join(", ")}`);
  }

  const lang = timelineLanguage(timeline);
  const outDir = path.join(projectOutputDir(project, ROOT), "shorts");
  fs.mkdirSync(outDir, { recursive: true });
  for (const plan of plans) {
    for (const warning of plan.warnings) console.warn(`⚠️  ${warning}`);
    const ranges = plan.segments.map((s) => `${s.fromScene}…${s.toScene}`).join(" + ");
    process.stdout.write(`▶ ${plan.id} (${plan.totalSeconds.toFixed(1)}s: ${ranges}) … `);
    const t0 = Date.now();
    const file = renderShort(plan, video, outDir, lang);
    const got = probeDuration(file);
    console.log(`✓ ${path.relative(ROOT, file)} ${got.toFixed(1)}s in ${((Date.now() - t0) / 1000).toFixed(0)}s`);
  }
}

try {
  main();
} catch (error) {
  console.error(`❌ ${(error as Error).message}`);
  process.exit(1);
}
