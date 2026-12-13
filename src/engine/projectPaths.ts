/**
 * projectPaths.ts — one place that maps a project id to its folders.
 *
 * Layout (2026-12): one video = one folder, one sub-folder per language.
 *
 *   projects/<video>/<lang>/        script.txt, storyboard-data.ts, timeline.json …
 *   public/audio/<video>/<lang>/    sceneNN.wav, voice.wav
 *   output/<video>/<lang>/          video.mp4, shorts/
 *   diagnostics/<video>/<lang>/     contact/
 *
 * The project id is the path below projects/, written with "/":
 * "video-019-samsung-empire/en". Legacy flat projects (projects/<id>/) keep a
 * one-segment id and work unchanged. `<video>/` may also hold shared source
 * files (the Vietnamese transcript, translation notes) next to the language
 * folders.
 */
import * as fs from "fs";
import * as path from "path";

export const PROJECTS_ROOT = "projects";

const SEGMENT = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const LANG = /^[a-z]{2}$/;

/** Default TTS/alignment flags for a language folder (pm config/languages.json). */
export const LANGUAGE_DEFAULTS: Record<string, { engine: "edge" | "kokoro"; voice: string; speed: number }> = {
  vi: { engine: "edge", voice: "vi-VN-NamMinhNeural", speed: 1 },
  en: { engine: "kokoro", voice: "am_echo", speed: 1.15 },
  ko: { engine: "edge", voice: "ko-KR-InJoonNeural", speed: 1.15 },
  ja: { engine: "kokoro", voice: "jf_nezumi", speed: 1.15 },
  de: { engine: "edge", voice: "de-DE-ChristophNeural", speed: 1.15 },
  es: { engine: "edge", voice: "es-ES-AlvaroNeural", speed: 1 },
  zh: { engine: "edge", voice: "zh-CN-YunxiNeural", speed: 1 },
};

function projectsRoot(root = process.cwd()): string {
  return path.resolve(root, PROJECTS_ROOT);
}

/**
 * Resolve a --project argument to a project folder. Accepts an id
 * ("video-019-samsung-empire/en", legacy "video-015-…") or an existing path.
 */
export function resolveProjectDir(arg: string, root = process.cwd()): string {
  if (!arg) throw new Error("--project <id> required");
  const asPath = path.resolve(root, arg);
  const underProjects = path.resolve(projectsRoot(root), arg);
  if (fs.existsSync(underProjects)) return underProjects;
  if (fs.existsSync(asPath)) return asPath;
  return underProjects;
}

/**
 * The project id of a folder: its path below projects/ with "/" separators,
 * or the folder name for a project kept outside projects/.
 */
export function projectIdOf(projectDir: string, root = process.cwd()): string {
  const relative = path.relative(projectsRoot(root), path.resolve(root, projectDir));
  const inside = relative !== "" && !relative.startsWith("..") && !path.isAbsolute(relative);
  return inside ? relative.split(path.sep).join("/") : path.basename(path.resolve(root, projectDir));
}

/** Split a project id; `lang` is set only for the nested <video>/<lang> layout. */
export function parseProjectId(id: string): { video: string; lang?: string } {
  const parts = id.split("/");
  if (parts.length === 2 && LANG.test(parts[1])) return { video: parts[0], lang: parts[1] };
  return { video: id };
}

/** True for a well-formed id: one safe segment, or <video>/<two-letter lang>. */
export function isProjectId(id: string): boolean {
  const parts = id.split("/");
  if (!parts.every((part) => SEGMENT.test(part))) return false;
  return parts.length === 1 || (parts.length === 2 && LANG.test(parts[1]));
}

export const projectAudioDir = (id: string, root = process.cwd()) => path.resolve(root, "public", "audio", ...id.split("/"));
/** Public-relative voice path stored in timeline.audio. */
export const projectAudioRef = (id: string) => `audio/${id}/voice.wav`;
export const projectOutputDir = (id: string, root = process.cwd()) => path.resolve(root, "output", ...id.split("/"));
export const projectDiagnosticsDir = (id: string, root = process.cwd()) => path.resolve(root, "diagnostics", ...id.split("/"));

/** Relative import prefix from a project folder back to the repo root ("../../" or "../../../"). */
export function repoRootPrefix(id: string): string {
  return "../".repeat(id.split("/").length + 1);
}

/** Highest video number used by any project, flat or nested. */
export function highestVideoNumber(root = process.cwd()): number {
  const dir = projectsRoot(root);
  if (!fs.existsSync(dir)) return 0;
  return Math.max(0, ...fs.readdirSync(dir).map((name) => Number(/^video-(\d+)/.exec(name)?.[1] ?? 0)));
}

/**
 * Find the video folder that already uses a number ("019" → "video-019-…"),
 * so a new language joins it instead of taking a fresh number.
 */
export function videoFolderForNumber(num: number, root = process.cwd()): string | undefined {
  const dir = projectsRoot(root);
  if (!fs.existsSync(dir)) return undefined;
  return fs.readdirSync(dir).find((name) => Number(/^video-(\d+)/.exec(name)?.[1]) === num
    && fs.statSync(path.join(dir, name)).isDirectory());
}

/** Two folders sharing one video number is the error this layout exists to prevent. */
export function duplicateVideoNumbers(root = process.cwd()): Array<{ number: number; folders: string[] }> {
  const dir = projectsRoot(root);
  if (!fs.existsSync(dir)) return [];
  const byNumber = new Map<number, string[]>();
  for (const name of fs.readdirSync(dir)) {
    const n = Number(/^video-(\d+)/.exec(name)?.[1]);
    if (!Number.isFinite(n) || !fs.statSync(path.join(dir, name)).isDirectory()) continue;
    byNumber.set(n, [...(byNumber.get(n) ?? []), name]);
  }
  return [...byNumber].filter(([, folders]) => folders.length > 1).map(([number, folders]) => ({ number, folders }));
}
