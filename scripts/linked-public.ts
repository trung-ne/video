/**
 * A temp Remotion public dir made of links into public/.
 *
 * On Windows the Remotion bundler COPIES the whole public dir (≈1.3 GB, mostly
 * every project's audio) into each bundle, and static assets were intermittently
 * missing (404) mid-render. Links are forwarded into the bundle instead of
 * copied, so the bundle is small and every asset resolves to the real file.
 *
 * audio/ is excluded except for the explicitly kept public-relative paths
 * (e.g. "audio/<id>/voice.mastered.wav" keeps the audio/<id>/ folder).
 */
import * as fs from "fs";
import * as os from "os";
import * as path from "path";

function link(src: string, dst: string): void {
  try {
    fs.symlinkSync(src, dst, fs.statSync(src).isDirectory() ? "junction" : "file");
  } catch {
    fs.cpSync(src, dst, { recursive: true });
  }
}

export function createLinkedPublic(keepAudioPaths: string[] = []): string {
  const realPublic = path.join(process.cwd(), "public");
  const tmpPublic = fs.mkdtempSync(path.join(os.tmpdir(), "linked-public-"));
  for (const name of fs.readdirSync(realPublic)) {
    if (name === "audio") continue;
    link(path.join(realPublic, name), path.join(tmpPublic, name));
  }
  const audioFolders = new Set(
    keepAudioPaths
      .map((p) => p.replace(/\\/g, "/").split("/"))
      .filter((parts) => parts[0] === "audio" && parts.length >= 2)
      .map((parts) => (parts.length > 2 ? parts[1] : "")),
  );
  if (audioFolders.size) fs.mkdirSync(path.join(tmpPublic, "audio"));
  for (const folder of audioFolders) {
    if (folder) {
      link(path.join(realPublic, "audio", folder), path.join(tmpPublic, "audio", folder));
    } else {
      for (const p of keepAudioPaths) {
        const parts = p.replace(/\\/g, "/").split("/");
        if (parts.length === 2) link(path.join(realPublic, p), path.join(tmpPublic, p));
      }
    }
  }
  return tmpPublic;
}

// Remove the links themselves first so a recursive delete can never follow a
// junction into the real public/ tree; only copied fallbacks are deleted.
export function removeLinkedPublic(dir: string): void {
  if (!fs.existsSync(dir)) return;
  for (const name of fs.readdirSync(dir)) {
    const entry = path.join(dir, name);
    const stat = fs.lstatSync(entry);
    if (stat.isSymbolicLink()) fs.unlinkSync(entry);
    else if (name === "audio" && stat.isDirectory()) removeLinkedPublic(entry);
    else fs.rmSync(entry, { recursive: true, force: true });
  }
  fs.rmdirSync(dir);
}

/**
 * A temp public dir holding real COPIES of only the files a timeline uses.
 *
 * With parallel render tabs, files reached through the junctions above
 * intermittently returned ENOENT (Remotion's server → 404, render cancelled;
 * video-015 at 4 tabs). Copying the referenced files removes the junction
 * from the request path while keeping the dir small. Every string in the
 * timeline that names a file under public/ (directly or as a manifest alias)
 * is copied; anything missed fails loudly as a 404, never silently.
 *
 * `parentDir` places the copy somewhere other than the OS temp dir. render.ts
 * puts it (and the Remotion bundle) inside the run's staging dir: on
 * 2026-12-11 something swept %TEMP% mid-render and Remotion's server answered
 * 404 (lstat ENOENT) for files it had copied, cancelling two renders.
 */
export function createUsedAssetsPublic(
  timeline: unknown,
  resolve: (ref: string) => string,
  keepPaths: string[] = [],
  parentDir: string = os.tmpdir(),
): { dir: string; fileCount: number } {
  const realPublic = path.join(process.cwd(), "public");
  fs.mkdirSync(parentDir, { recursive: true });
  const tmpPublic = fs.mkdtempSync(path.join(parentDir, "used-public-"));
  const wanted = new Set<string>();
  const consider = (value: string) => {
    if (!value || value.length > 400 || /^(#|rgb|hsl|linear-|radial-|https?:)/.test(value)) return;
    for (const candidate of [value, resolve(value)]) {
      const rel = candidate.replace(/\\/g, "/").replace(/^\/+/, "").replace(/^public\//, "");
      if (!rel || rel.includes("..")) continue;
      const abs = path.join(realPublic, rel);
      if (fs.existsSync(abs) && fs.statSync(abs).isFile()) wanted.add(rel);
    }
  };
  const walk = (node: unknown) => {
    if (typeof node === "string") consider(node);
    else if (Array.isArray(node)) node.forEach(walk);
    else if (node && typeof node === "object") Object.values(node).forEach(walk);
  };
  walk(timeline);
  keepPaths.forEach(consider);
  for (const rel of wanted) {
    const dst = path.join(tmpPublic, rel);
    fs.mkdirSync(path.dirname(dst), { recursive: true });
    fs.copyFileSync(path.join(realPublic, rel), dst);
  }
  return { dir: tmpPublic, fileCount: wanted.size };
}
