/**
 * migrate-project-layout.ts — move flat projects into projects/<video>/<lang>/.
 *
 *   npx ts-node scripts/migrate-project-layout.ts \
 *     --move video-021-ko-samsung-empire=video-019-samsung-empire/ko \
 *     --source "projects/Tôi tìm hiểu về công ty Samsung để bạn không phải làm"=video-019-samsung-empire \
 *     [--apply]
 *
 * Dry run by default: prints every move and rewrite, touches nothing.
 * With --apply, for each --move:
 *   1. moves projects/<old>, public/audio/<old>, output/<old>, diagnostics/<old>
 *      to the matching <video>/<lang> folders (refuses to overwrite anything);
 *   2. fixes relative imports in the project's .ts files ("../../src" → "../../../src"),
 *      and the id/language/prefixes in project.json and metadata.json;
 *   3. recompiles timeline.json from the cached TTS/alignment
 *      (npm run lean -- --from compile --to compile), so timeline.audio and its
 *      provenance point at the new audio folder. No TTS is re-run.
 * Each --source moves the files of a source folder (Vietnamese transcript,
 * translations) into projects/<video>/ next to the language folders.
 *
 * Rendered MP4s move as files and stay playable; their production-report
 * describes the old timeline, so re-render before `npm run publish`.
 */
import { spawnSync } from "child_process";
import * as fs from "fs";
import * as path from "path";
import { isProjectId, parseProjectId, projectAudioDir, projectDiagnosticsDir, projectOutputDir, repoRootPrefix } from "../src/engine/projectPaths";

const args = process.argv.slice(2);
const apply = args.includes("--apply");
const ROOT = process.cwd();

function pairs(flag: string): Array<[string, string]> {
  const out: Array<[string, string]> = [];
  args.forEach((value, i) => {
    if (value !== flag) return;
    const pair = args[i + 1] ?? "";
    const eq = pair.lastIndexOf("=");
    if (eq <= 0) throw new Error(`${flag} expects <from>=<to>; got ${JSON.stringify(pair)}`);
    out.push([pair.slice(0, eq), pair.slice(eq + 1)]);
  });
  return out;
}

const moves = pairs("--move");
const sources = pairs("--source");
if (!moves.length && !sources.length) {
  console.error("Usage: migrate-project-layout.ts --move <old-id>=<video>/<lang> … [--source <folder>=<video>] [--apply]");
  process.exit(2);
}

const rel = (p: string) => path.relative(ROOT, p) || ".";
const plan: string[] = [];
const actions: Array<() => void> = [];

// The plan is checked against a simulated tree: paths moved away earlier in
// the plan are free, paths moved in are taken.
const vacated: string[] = [];
const occupied = new Set<string>();
const within = (p: string, dir: string) => p === dir || p.startsWith(dir + path.sep);
function exists(p: string): boolean {
  if ([...occupied].some((o) => within(p, o))) return true;
  return fs.existsSync(p) && !vacated.some((v) => within(p, v));
}

function moveDir(from: string, to: string): void {
  if (!exists(from)) return;
  if (exists(to)) throw new Error(`refusing to overwrite ${rel(to)}`);
  plan.push(`move ${rel(from)} → ${rel(to)}`);
  vacated.push(from);
  occupied.add(to);
  if (within(to, from)) {
    // projects/video-019-x → projects/video-019-x/en: go through a temporary name.
    const tmp = `${from}.migrating`;
    actions.push(() => {
      fs.renameSync(from, tmp);
      fs.mkdirSync(path.dirname(to), { recursive: true });
      fs.renameSync(tmp, to);
    });
    return;
  }
  actions.push(() => {
    fs.mkdirSync(path.dirname(to), { recursive: true });
    fs.renameSync(from, to);
  });
}

function rewrite(file: string, edit: (text: string) => string, label: string): void {
  actions.push(() => {
    if (!fs.existsSync(file)) return;
    const before = fs.readFileSync(file, "utf8");
    const after = edit(before);
    if (after !== before) fs.writeFileSync(file, after);
  });
  plan.push(`rewrite ${label}`);
}

const recompile: string[] = [];

for (const [oldId, newId] of moves) {
  const { lang } = parseProjectId(newId);
  if (!isProjectId(newId) || !lang) throw new Error(`target must be <video>/<lang>; got ${newId}`);
  if (oldId.includes("/")) throw new Error(`source must be a flat project id; got ${oldId}`);
  const oldDir = path.join(ROOT, "projects", oldId);
  if (!fs.existsSync(oldDir)) throw new Error(`projects/${oldId} not found`);
  const newDir = path.join(ROOT, "projects", ...newId.split("/"));

  moveDir(oldDir, newDir);
  moveDir(projectAudioDir(oldId, ROOT), projectAudioDir(newId, ROOT));
  moveDir(projectOutputDir(oldId, ROOT), projectOutputDir(newId, ROOT));
  moveDir(projectDiagnosticsDir(oldId, ROOT), projectDiagnosticsDir(newId, ROOT));

  const oldPrefix = repoRootPrefix(oldId);
  const newPrefix = repoRootPrefix(newId);
  for (const name of fs.readdirSync(oldDir).filter((f) => /\.(ts|tsx)$/.test(f))) {
    rewrite(path.join(newDir, name), (t) => t.split(`"${oldPrefix}`).join(`"${newPrefix}`), `${newId}/${name}: imports ${oldPrefix} → ${newPrefix}`);
  }
  rewrite(path.join(newDir, "project.json"), (t) => {
    const json = JSON.parse(t);
    json.projectId = newId;
    json.language = lang;
    for (const key of ["styleProfile", "qualityProfile"]) {
      if (typeof json[key] === "string") json[key] = json[key].replace(oldPrefix, newPrefix);
    }
    return `${JSON.stringify(json, null, 2)}\n`;
  }, `${newId}/project.json: projectId, language ${lang}`);
  rewrite(path.join(newDir, "metadata.json"), (t) => {
    const json = JSON.parse(t);
    json.id = newId;
    json.video = parseProjectId(newId).video;
    json.language = lang;
    return `${JSON.stringify(json, null, 2)}\n`;
  }, `${newId}/metadata.json: id`);
  if (fs.existsSync(path.join(oldDir, "timeline.json"))) recompile.push(newId);
}

for (const [folder, video] of sources) {
  if (!isProjectId(video) || parseProjectId(video).lang) throw new Error(`--source target must be a video folder; got ${video}`);
  const from = path.resolve(ROOT, folder);
  if (!fs.existsSync(from)) throw new Error(`${folder} not found`);
  const target = path.join(ROOT, "projects", video);
  for (const name of fs.readdirSync(from)) {
    moveDir(path.join(from, name), path.join(target, name));
  }
  plan.push(`remove empty ${rel(from)}`);
  actions.push(() => {
    if (fs.readdirSync(from).length === 0) fs.rmdirSync(from);
  });
}

for (const id of recompile) plan.push(`recompile ${id} (npm run lean -- --project ${id} --from compile --to compile)`);

console.log(`${apply ? "Applying" : "Dry run —"} ${plan.length} step(s):`);
for (const step of plan) console.log(`  · ${step}`);
if (!apply) {
  console.log("\nNothing changed. Re-run with --apply.");
  process.exit(0);
}

for (const action of actions) action();
for (const id of recompile) {
  const result = spawnSync(`npm run lean -- --project ${id} --from compile --to compile`, { stdio: "inherit", shell: true });
  if (result.status !== 0) {
    console.error(`❌ recompile failed for ${id}; files are already moved — fix and re-run that command.`);
    process.exit(1);
  }
}
console.log("\n✅ Migration done.");
