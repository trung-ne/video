/**
 * new-project.ts — Tạo folder project mới với structure chuẩn
 * npx ts-node scripts/new-project.ts --idea "Chủ đề video"
 * npx ts-node scripts/new-project.ts --transcript "path/to/file.txt"
 * npx ts-node scripts/new-project.ts --url "https://youtube.com/watch?v=..."
 */

import * as fs from "fs";
import * as path from "path";
import { execSync } from "child_process";
import { createDefaultProjectManifest } from "../src/types/project";

const args = process.argv.slice(2);
function getArg(flag: string) { const i = args.indexOf(flag); return i !== -1 ? args[i + 1] : undefined; }

const idea = getArg("--idea");
const transcript = getArg("--transcript");
const url = getArg("--url");
const nameInput = getArg("--name");
const auto = args.includes("--auto");
if (auto) {
  console.error("\n❌ --auto is locked because it invoked Route B.");
  console.error("   Create the project without --auto, then author storyboard-data.ts through Route A.");
  process.exit(2);
}

const projectsDir = path.join(process.cwd(), "projects");

// Ensure projects dir exists
if (!fs.existsSync(projectsDir)) {
  fs.mkdirSync(projectsDir, { recursive: true });
  console.log("✓ Created /projects directory");
}

// Generate folder name & ID
function generateFolderName(): string {
  const existingNumbers = fs.readdirSync(projectsDir)
    .map((name) => Number(/^video-(\d+)/.exec(name)?.[1] ?? 0))
    .filter((number) => Number.isFinite(number));
  const videoNum = String(Math.max(0, ...existingNumbers) + 1).padStart(3, "0");
  const slug = nameInput
    ? nameInput.toLowerCase().replace(/[^a-z0-9]+/g, "-")
    : (idea || "untitled")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .slice(0, 30);
  return `video-${videoNum}-${slug}`;
}

const folderName = generateFolderName();
const projectPath = path.join(projectsDir, folderName);
const videoId = folderName;

console.log(`\n🎬 Creating project: ${folderName}\n`);

// Create folder
if (fs.existsSync(projectPath)) {
  console.error(`❌ Folder already exists: ${projectPath}`);
  process.exit(1);
}

fs.mkdirSync(projectPath, { recursive: true });
console.log(`✓ Created folder: ${projectPath}`);

// Create metadata.json
const metadata = {
  id: videoId,
  name: folderName.replace(/^video-\d+-/, ""),
  idea: idea || null,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
  status: "created",
  durationSeconds: null,
  durationFrames: null,
  assets: [],
  scriptSource: transcript ? "transcript" : url ? "youtube" : idea ? "idea" : null,
  transcriptLines: 0,
  timelineVersion: 0,
  outputPath: null,
  outputSize: null,
  notes: "",
};

fs.writeFileSync(path.join(projectPath, "metadata.json"), JSON.stringify(metadata, null, 2));
console.log("✓ Created metadata.json");
fs.writeFileSync(
  path.join(projectPath, "project.json"),
  `${JSON.stringify(createDefaultProjectManifest(videoId), null, 2)}\n`,
  "utf8",
);
console.log("✓ Created project.json");

// Create idea.txt
if (idea) {
  fs.writeFileSync(path.join(projectPath, "idea.txt"), idea);
  console.log(`✓ Created idea.txt`);
}

// Handle transcript
if (transcript) {
  if (!fs.existsSync(transcript)) {
    console.error(`❌ Transcript file not found: ${transcript}`);
    process.exit(1);
  }
  const transcriptContent = fs.readFileSync(transcript, "utf8");
  const transcriptPath = path.join(projectPath, "transcript.txt");
  fs.writeFileSync(transcriptPath, transcriptContent);
  metadata.transcriptLines = transcriptContent.split("\n").length;
  metadata.status = "transcript_provided";
  console.log(`✓ Copied transcript (${metadata.transcriptLines} lines)`);
} else if (url) {
  console.log(`\n📺 Extracting transcript from YouTube: ${url}`);
  try {
    // Call Python script to fetch transcript
    const videoId_yt = new URL(url).searchParams.get("v");
    if (!videoId_yt) {
      throw new Error("Invalid YouTube URL");
    }

    const pythonScript = `
import sys
import io
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')
from youtube_transcript_api import YouTubeTranscriptApi

try:
    transcript = YouTubeTranscriptApi.get_transcript('${videoId_yt}', languages=['vi', 'en'])
    full_text = '\\n'.join([f"[{t['start']:.1f}s-{(t['start']+t['duration']):.1f}s]\\n{t['text']}" for t in transcript])
    print(full_text)
except:
    print("Failed to fetch transcript")
`;

    const result = execSync(`python -c "${pythonScript.replace(/"/g, '\\"')}"`, {
      encoding: "utf8",
      maxBuffer: 10 * 1024 * 1024,
    });

    const transcriptPath = path.join(projectPath, "transcript.txt");
    fs.writeFileSync(transcriptPath, result);
    metadata.transcriptLines = result.split("\n").length;
    metadata.status = "transcript_extracted";
    console.log(`✓ Extracted transcript (${metadata.transcriptLines} lines)`);
  } catch (e) {
    console.warn(`⚠️ Could not extract transcript: ${(e as Error).message}`);
    console.log(`   → Create transcript.txt manually in ${projectPath}`);
    metadata.status = "url_provided";
  }
}

// Lean scaffold (default profile for new videos): script.txt starts as a copy
// of the transcript for editing, plus a storyboard-data.ts skeleton. Never
// overwrite authored files that already exist.
const transcriptFile = path.join(projectPath, "transcript.txt");
const scriptFile = path.join(projectPath, "script.txt");
if (fs.existsSync(transcriptFile) && !fs.existsSync(scriptFile)) {
  fs.copyFileSync(transcriptFile, scriptFile);
  console.log(`✓ Created script.txt (copy of transcript — edit it before authoring)`);
}
const storyboardSource = path.join(projectPath, "storyboard-data.ts");
if (!fs.existsSync(storyboardSource)) {
  fs.writeFileSync(storyboardSource, [
    `// Lean profile: narration comes from script.txt; one scene = one whole idea.`,
    `// Guide: CLAUDE.md "Viết storyboard"; example: projects/video-011-lean-han-quoc/storyboard-data.ts`,
    `import type { LeanAuthoredScene } from "../../src/types/storyboard";`,
    ``,
    `export const QUALITY_PROFILE = "lean";`,
    `export const VISUAL_STYLE = "icon";`,
    ``,
    `export const CAST = {`,
    `  host: { src: "characters/cat_explain", poseFamily: "narrator" as const },`,
    `};`,
    ``,
    `export const SCENES: LeanAuthoredScene[] = [`,
    `  // { marker: "<verbatim phrase from script.txt>", grammar: "...", emotion: "...",`,
    `  //   purpose: "...", viewerFocus: "...", slots: { ... } },`,
    `];`,
    ``,
  ].join("\n"));
  console.log(`✓ Created storyboard-data.ts (lean skeleton)`);
}

// Create .gitkeep
fs.writeFileSync(path.join(projectPath, ".gitkeep"), "");

// Update metadata
fs.writeFileSync(path.join(projectPath, "metadata.json"), JSON.stringify(metadata, null, 2));

console.log(`\n✅ Project created: ${projectPath} (lean profile)`);
console.log(`\n🚀 Next steps (CLAUDE.md → Quy trình lean):`);
if (!transcript && !url && idea) {
  console.log(`   1. Write the narration: ${projectPath}/script.txt (from idea.txt)`);
} else {
  console.log(`   1. Edit ${projectPath}/script.txt: fix ASR errors, cut filler, cold-open hook`);
}
console.log(`   2. Author ${projectPath}/storyboard-data.ts — one scene per whole idea`);
console.log(`   3. npm run lean -- --project ${videoId}      (build → TTS → align → compile → contact sheet)`);
console.log(`   4. Review diagnostics/${videoId}/contact/sheet-*.png, fix, re-run with --from build`);
console.log(`   5. npm run render -- --project ${videoId}`);
