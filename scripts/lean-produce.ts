/**
 * One-command lean production run (QUALITY_PROFILE = "lean").
 *
 *   npm run lean -- --project <id> [--from build|tts|align|compile|contact]
 *     [--to build|tts|align|compile|contact] [--engine edge|kokoro]
 *     [--voice vi-VN-NamMinhNeural] [--lang vi] [--speed 1.0] [--tts-retries 6] [--no-contact]
 *     [--no-auto-assets]
 *
 * Runs, in order: generate-assets → build-storyboard → storyboard-to-tts → TTS →
 * align_words → compile-storyboard → contact sheets.
 *
 * generate-assets (part of the build stage) draws icon/character art the
 * storyboard names but the selected ASSET_STYLE lacks, so a missing asset stops
 * the run before TTS instead of failing compile. --no-auto-assets skips it.
 *
 * TTS engines (both cache finished scenes and write the same durations.json):
 *   edge   (default) — Edge TTS, retried: it drops with NoAudioReceived.
 *   kokoro — local Kokoro-82M, no Vietnamese. Default voice am_echo, align
 *            language en. Runs in .venv-kokoro (override: KOKORO_PYTHON).
 *            The Kokoro lang_code is the voice's first letter (a=US, b=UK…).
 *
 * --speed: speaking-rate multiplier for either engine (1.15 = 15% faster;
 * Edge gets it as --rate +15%). Part of the TTS cache key, so changing it
 * re-synthesizes every scene — pass the same value on every --from tts|… re-run.
 *
 * It stops before render on purpose: the contact sheets are the visual gate.
 * Review diagnostics/<id>/contact/sheet-*.png, fix storyboard-data.ts, re-run
 * with --from build (TTS/alignment reuse their caches), then
 * `npm run render -- --project <id>`.
 *
 * This script only sequences existing commands; it never skips or relaxes a gate.
 */
import { spawnSync } from "child_process";
import * as fs from "fs";
import * as path from "path";
import {
  LANGUAGE_DEFAULTS, parseProjectId, projectAudioDir, projectAudioRef, projectDiagnosticsDir, projectIdOf, resolveProjectDir,
} from "../src/engine/projectPaths";

const STAGES = ["build", "tts", "align", "compile", "contact"] as const;

/** Kokoro lang_code (first letter of the voice id) → Whisper language. */
const KOKORO_WHISPER_LANG: Record<string, string> = {
  a: "en", b: "en", e: "es", f: "fr", h: "hi", i: "it", j: "ja", p: "pt", z: "zh",
};
type Stage = (typeof STAGES)[number];

function arg(name: string): string | undefined {
  const i = process.argv.indexOf(name);
  return i >= 0 ? process.argv[i + 1] : undefined;
}

function stageArg(name: string, fallback: Stage): Stage {
  const value = (arg(name) ?? fallback) as Stage;
  if (!STAGES.includes(value)) throw new Error(`${name} must be one of ${STAGES.join(", ")}`);
  return value;
}

function run(label: string, cmd: string, args: string[], env: NodeJS.ProcessEnv = {}): number {
  const t0 = Date.now();
  console.log(`\n▶ ${label}`);
  const quoted = args.map((a) => (/[\s"]/.test(a) ? `"${a.replace(/"/g, '\\"')}"` : a));
  const result = spawnSync([cmd, ...quoted].join(" "), {
    stdio: "inherit",
    shell: true,
    env: { ...process.env, ...env },
  });
  const status = result.status ?? 1;
  console.log(`${status === 0 ? "✓" : "✗"} ${label} (${((Date.now() - t0) / 1000).toFixed(1)}s)`);
  return status;
}

function must(label: string, cmd: string, args: string[], env?: NodeJS.ProcessEnv): void {
  if (run(label, cmd, args, env) !== 0) {
    console.error(`\n❌ Stopped at "${label}". Fix the cause and re-run with --from at this stage.`);
    process.exit(1);
  }
}

function main(): void {
  const projectArg = arg("--project");
  if (!projectArg) throw new Error("--project <id> required");
  const dir = resolveProjectDir(projectArg);
  const project = projectIdOf(dir);
  // Nested projects (projects/<video>/<lang>/) know their language: voice, engine,
  // speed and the alignment/font language default from it, so a wrong --lang
  // can no longer slip in. Explicit flags still win.
  const langDefaults = LANGUAGE_DEFAULTS[parseProjectId(project).lang ?? ""];
  const source = path.join(dir, "storyboard-data.ts");
  if (!fs.existsSync(source)) throw new Error(`${source} not found`);
  if (!/export\s+const\s+QUALITY_PROFILE\s*=\s*["']lean["']/.test(fs.readFileSync(source, "utf8"))) {
    throw new Error(`${source} is not a lean project (export const QUALITY_PROFILE = "lean"). Use the strict pipeline instead.`);
  }

  const from = STAGES.indexOf(stageArg("--from", "build"));
  const to = STAGES.indexOf(stageArg("--to", "contact"));
  const want = (s: Stage) => STAGES.indexOf(s) >= from && STAGES.indexOf(s) <= to;
  const engine = arg("--engine") ?? (arg("--voice") ? "edge" : langDefaults?.engine ?? "edge");
  if (engine !== "edge" && engine !== "kokoro") throw new Error("--engine must be edge or kokoro");
  const voice = arg("--voice")
    ?? (langDefaults && langDefaults.engine === engine ? langDefaults.voice : undefined)
    ?? (engine === "kokoro" ? "am_echo" : "vi-VN-NamMinhNeural");
  const lang = arg("--lang") ?? parseProjectId(project).lang
    ?? (engine === "kokoro" ? KOKORO_WHISPER_LANG[voice[0]] ?? "en" : "vi");
  const retries = Math.max(1, Number(arg("--tts-retries") ?? 6));
  const speed = Number(arg("--speed") ?? (langDefaults && langDefaults.engine === engine && !arg("--voice") ? langDefaults.speed : 1));
  if (!Number.isFinite(speed) || speed < 0.5 || speed > 2) throw new Error("--speed must be between 0.5 and 2");
  const edgeRatePct = Math.round((speed - 1) * 100);
  const edgeRate = `${edgeRatePct >= 0 ? "+" : ""}${edgeRatePct}%`;
  const utf8 = { PYTHONIOENCODING: "utf-8", PYTHONUTF8: "1" };
  const storyboard = path.join(dir, "storyboard.json");
  const audioDir = path.relative(process.cwd(), projectAudioDir(project));
  console.log(`project ${project} · ${engine} ${voice} · lang ${lang} · speed ${speed}`);
  const t0 = Date.now();

  if (want("build")) {
    if (!process.argv.includes("--no-auto-assets")) {
      must("generate missing assets", "npx", ["ts-node", "scripts/generate-assets.ts", "--project", project]);
    }
    must("build storyboard", "npx", ["ts-node", "scripts/build-storyboard.ts", "--project", project]);
  }

  if (want("tts")) {
    must("split narration for TTS", "npx", ["ts-node", "scripts/storyboard-to-tts.ts", "--storyboard", storyboard]);
    if (engine === "kokoro") {
      const python = process.env.KOKORO_PYTHON ?? path.join(".venv-kokoro", "Scripts", "python.exe");
      if (!fs.existsSync(python)) {
        throw new Error(`${python} not found. Create it: py -3.11 -m venv .venv-kokoro && ` +
          `.venv-kokoro\\Scripts\\python -m pip install --extra-index-url https://download.pytorch.org/whl/cpu kokoro soundfile`);
      }
      must(`Kokoro TTS (${voice})`, python, [
        "scripts/tts_kokoro.py",
        "--scenes", path.join(dir, "tts_scenes.json"),
        "--outdir", audioDir,
        "--manifest", path.join(dir, "durations.json"),
        "--voice", voice,
        "--lang", voice[0],
        "--speed", String(speed),
      ], utf8);
    }
  }

  if (want("tts") && engine === "edge") {
    const ttsArgs = [
      "-3.11", "scripts/tts_edge.py",
      "--scenes", path.join(dir, "tts_scenes.json"),
      "--outdir", audioDir,
      "--manifest", path.join(dir, "durations.json"),
      "--voice", voice,
      "--rate", edgeRate,
    ];
    // NoAudioReceived comes in bursts when Edge throttles; retrying at once just
    // burns attempts. Back off 1, 2, 4… min (capped at 5) between attempts.
    let ok = false;
    for (let attempt = 1; attempt <= retries && !ok; attempt++) {
      if (attempt > 1) {
        const waitSec = Math.min(300, 60 * 2 ** (attempt - 2));
        console.log(`  waiting ${waitSec}s before retrying (Edge throttling)…`);
        Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, waitSec * 1000);
      }
      ok = run(`Edge TTS (attempt ${attempt}/${retries})`, "py", ttsArgs, utf8) === 0;
    }
    if (!ok) {
      console.error(`\n❌ Edge TTS still failing after ${retries} attempts (cached scenes are kept). Re-run with --from tts later.`);
      process.exit(1);
    }
  }

  if (want("align")) {
    must("word alignment", "py", [
      "-3.11", "scripts/align_words.py",
      "--wav", path.join(audioDir, "voice.wav"),
      "--outdir", dir,
      "--model", "small",
      "--lang", lang,
      "--scenes", path.join(dir, "tts_scenes.json"),
    ], utf8);
  }

  if (want("compile")) {
    must("compile timeline", "npx", [
      "ts-node", "scripts/compile-storyboard.ts",
      "--storyboard", storyboard,
      "--out", path.join(dir, "timeline.json"),
      "--durations", path.join(dir, "durations.json"),
      "--words", path.join(dir, "words.json"),
      "--alignment", path.join(dir, "alignment.json"),
      "--audio", projectAudioRef(project),
    ]);
  }

  if (want("contact") && !process.argv.includes("--no-contact")) {
    must("contact sheets", "npx", ["ts-node", "scripts/contact-sheet.ts", "--project", project]);
  }

  console.log(`\n✅ lean run done in ${((Date.now() - t0) / 60000).toFixed(1)} min.`);
  if (to >= STAGES.indexOf("contact")) {
    console.log(`Next: review ${path.relative(process.cwd(), projectDiagnosticsDir(project))}/contact/sheet-*.png, fix storyboard-data.ts,`);
    console.log(`      re-run with --from build (TTS/alignment caches are reused), then`);
    console.log(`      npm run render -- --project ${project}`);
  }
}

try {
  main();
} catch (error) {
  console.error(`❌ ${(error as Error).message}`);
  process.exit(1);
}
