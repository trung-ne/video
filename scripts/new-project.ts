/**
 * new-project.ts — Tạo folder project mới với structure chuẩn
 *
 * Một video = một folder, mỗi ngôn ngữ một folder con: projects/<video>/<lang>/.
 *   Video mới:         --name <slug> --lang <vi|en|ko|ja|de…> (--transcript … | --idea … | --url …)
 *                      → projects/video-NNN-<slug>/<lang>/  (NNN = số lớn nhất + 1)
 *   Thêm ngôn ngữ:     --video <video-NNN-slug | NNN> --lang <lang> --transcript …
 *                      → projects/video-NNN-slug/<lang>/    (dùng lại số của video, không cấp số mới)
 */

import * as fs from "fs";
import * as path from "path";
import { execSync } from "child_process";
import { createDefaultProjectManifest } from "../src/types/project";
import {
  duplicateVideoNumbers, highestVideoNumber, repoRootPrefix, videoFolderForNumber,
} from "../src/engine/projectPaths";

const args = process.argv.slice(2);
function getArg(flag: string) { const i = args.indexOf(flag); return i !== -1 ? args[i + 1] : undefined; }

const idea = getArg("--idea");
const transcript = getArg("--transcript");
const url = getArg("--url");
const nameInput = getArg("--name");
const videoInput = getArg("--video");
const langInput = getArg("--lang");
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
if (!langInput || !/^[a-z]{2}$/.test(langInput)) {
  console.error("❌ --lang <vi|en|ko|ja|de…> is required: projects live in projects/<video>/<lang>/.");
  process.exit(1);
}

function videoFolder(): string {
  if (videoInput) {
    const asNumber = /^(?:video-)?(\d+)$/.exec(videoInput);
    const existing = asNumber
      ? videoFolderForNumber(Number(asNumber[1]))
      : fs.existsSync(path.join(projectsDir, videoInput)) ? videoInput : undefined;
    if (!existing) {
      console.error(`❌ No video folder ${videoInput} in projects/. Omit --video to start a new video.`);
      process.exit(1);
    }
    return existing;
  }
  const videoNum = String(highestVideoNumber() + 1).padStart(3, "0");
  const slug = (nameInput || idea || "untitled")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);
  return `video-${videoNum}-${slug}`;
}

const folderName = videoFolder();
const videoId = `${folderName}/${langInput}`;
const projectPath = path.join(projectsDir, folderName, langInput);
const rootPrefix = repoRootPrefix(videoId);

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
  video: folderName,
  language: langInput,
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
  `${JSON.stringify(createDefaultProjectManifest(videoId, langInput, rootPrefix), null, 2)}\n`,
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
    `// Guide: CLAUDE.md "Viết storyboard"; example: projects/video-015-en-korea-leverage-full-v2/storyboard-data.ts`,
    `import type { LeanAuthoredScene } from "${rootPrefix}src/types/storyboard";`,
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

console.log(`\n✅ Project created: ${projectPath} (lean profile, id ${videoId})`);
for (const dup of duplicateVideoNumbers()) {
  console.warn(`⚠️  video number ${dup.number} is used by several folders: ${dup.folders.join(", ")} — run scripts/migrate-project-layout.ts`);
}
console.log(`\n🚀 Next steps (CLAUDE.md → Quy trình lean):`);
if (!transcript && !url && idea) {
  console.log(`   1. Write the narration: ${projectPath}/script.txt (from idea.txt)`);
} else {
  console.log(`   1. Edit ${projectPath}/script.txt: fix ASR errors, cut filler, cold-open hook`);
}
console.log(`   2. Author ${projectPath}/storyboard-data.ts — one scene per whole idea`);
console.log(`   3. npm run lean -- --project ${videoId}      (build → TTS → align → compile → contact sheet)`);
console.log(`   4. Review diagnostics/${videoId}/contact/sheet-*.png, fix, re-run with --from build`);
console.log(`   (voice, engine and --lang default from the ${langInput}/ folder)`);
console.log(`   5. npm run render -- --project ${videoId}`);
