/**
 * Lean quality profile.
 *
 * The strict profile turns ~100 director/aesthetic heuristics into blocking
 * gates. In practice the authoring agent then optimizes those proxies (scene
 * counts, pose ratios, occupancy targets) instead of the video, and output got
 * worse while runs got slower. The lean profile keeps every check *reported*,
 * but only rules that describe a technically broken artifact may block:
 * missing assets/audio, broken timing, text/asset collisions, content outside
 * the canvas, transitions that reference nothing, photo licensing policy.
 *
 * Everything else is downgraded to MINOR and treated as advice for the visual
 * review step (contact sheets), where a human/Claude judges the real frames.
 *
 * A project opts in by exporting `QUALITY_PROFILE = "lean"` from its
 * storyboard-data.ts; build-storyboard records it in storyboard.json,
 * compile-storyboard copies it into timeline.json, and render reads it there.
 */
import type { CheckResult, QualityIssue, QualityReport } from "./qualityCheck";

export type QualityProfile = "strict" | "lean";

/** Rules whose BLOCKER/MAJOR findings still block in the lean profile. */
export const LEAN_HARD_RULES: ReadonlySet<string> = new Set([
  // Artifact integrity
  "ASSET_EXISTS",
  "UNRESOLVED_ASSET",
  "UNIQUE_IDS",
  "FRAME_CONTINUITY",
  "DURATION_SUM",
  "AUDIO_EXISTS",
  "NARRATION",
  "SOURCE_RANGE",
  "SUBTITLE_COVERAGE",
  "SCENE_DURATION", // only its <1.8s flicker case is a BLOCKER
  // Grammar/slot contract the compiler needs to render anything at all
  "INTENT_REALIZED",
  "BEAT_UNANCHORED",
  "AUTHORED_TRANSITION_REALIZATION",
  "AUTHORED_TRANSITION_NOOP",
  // Visible defects
  "TEXT_OVERLAP",
  "TEXT_TRUNCATED",
  "CARD_OUT_OF_FRAME",
  "CARD_ICON_TEXT_COLLISION",
  "PAPER_CARD_COLLISION",
  "NO_EMOJI",
  // Policy
  "PHOTO_FACE_POLICY",
  // Scoped-check plumbing
  "CHUNK_SCOPE_MISSING",
  "CHUNK_SCOPE_DUPLICATE",
]);

export function qualityProfileOf(artifact: unknown): QualityProfile {
  return (artifact as { qualityProfile?: unknown } | null)?.qualityProfile === "lean" ? "lean" : "strict";
}

function downgrade(issue: QualityIssue): QualityIssue {
  if (issue.severity === "MINOR" || LEAN_HARD_RULES.has(issue.rule)) return issue;
  return { ...issue, severity: "MINOR", message: `[advisory] ${issue.message}` };
}

/**
 * Re-score a report under the lean profile. Scores are recomputed with the
 * same weights as qualityCheck's assembleReport so the number stays comparable.
 */
export function applyLeanProfile(report: QualityReport): QualityReport {
  const checks: CheckResult[] = report.checks.map((check) => {
    const issues = check.issues.map(downgrade);
    return { ...check, issues, passed: !issues.some((issue) => issue.severity !== "MINOR") };
  });
  const all = checks.flatMap((check) => check.issues);
  const blockers = all.filter((issue) => issue.severity === "BLOCKER").length;
  const majors = all.filter((issue) => issue.severity === "MAJOR").length;
  const minors = all.filter((issue) => issue.severity === "MINOR").length;
  const scorePercent = Math.max(0, 100 - Math.min(100, 15 * blockers + 6 * majors + minors));
  const grade: QualityReport["grade"] = blockers > 0 ? "F"
    : scorePercent >= 90 ? "A" : scorePercent >= 75 ? "B" : scorePercent >= 55 ? "C" : scorePercent >= 35 ? "D" : "F";
  return {
    ...report,
    timelinePath: `${report.timelinePath} [lean]`,
    checks,
    blockers,
    majors,
    minors,
    scorePercent,
    grade,
    summary: all
      .filter((issue) => issue.severity !== "MINOR")
      .slice(0, 8)
      .map((issue) => `[${issue.severity}] ${issue.message}`),
  };
}

/** Lean pass criterion: no hard-rule blocker or major. Grade is advisory. */
export function leanPasses(report: QualityReport): boolean {
  return report.blockers === 0 && report.majors === 0;
}
