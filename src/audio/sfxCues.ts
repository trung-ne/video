/**
 * Sound-effect cues for the production mix: a soft whoosh on every scene cut
 * and a pop on every authored on-screen change inside a scene (advance reveal,
 * pose/prop swap, handoff). Cues come only from the compiled timeline — the
 * same frames the picture changes on — so sound and picture cannot drift.
 *
 * A BUILD_UP scene that carries the previous canvas has no visible cut, so it
 * gets no whoosh; its icons still pop on their advance beats.
 */
export type SfxKind = "whoosh" | "pop";

export interface SfxCue {
  frame: number;
  kind: SfxKind;
}

interface CueScene {
  id?: string;
  startFrame: number;
  durationFrames?: number;
  visualGrammar?: string;
  cards?: Array<{ id?: string }>;
  authoredTransitionReceipts?: Array<{ frame: number }>;
}

/** The whoosh swells into the cut instead of starting on it. */
export const WHOOSH_LEAD_SECONDS = 0.13;
/** Two cues closer than this collapse into the earlier one. */
export const MIN_CUE_GAP_SECONDS = 0.4;

function isCarriedBuildUp(scene: CueScene): boolean {
  return scene.visualGrammar === "BUILD_UP" &&
    (scene.cards ?? []).some((card) => /-c\d+$/.test(String(card.id ?? "")));
}

export function planSfxCues(timeline: { fps?: number; scenes?: CueScene[] }): SfxCue[] {
  const fps = timeline.fps ?? 30;
  const lead = Math.round(WHOOSH_LEAD_SECONDS * fps);
  const minGap = Math.round(MIN_CUE_GAP_SECONDS * fps);
  const raw: SfxCue[] = [];
  for (const scene of timeline.scenes ?? []) {
    if (scene.startFrame > 0 && !isCarriedBuildUp(scene)) {
      raw.push({ frame: Math.max(0, scene.startFrame - lead), kind: "whoosh" });
    }
    for (const receipt of scene.authoredTransitionReceipts ?? []) {
      if (!Number.isFinite(receipt.frame)) continue;
      raw.push({ frame: scene.startFrame + receipt.frame, kind: "pop" });
    }
  }
  // Whooshes first on ties so a beat on a scene's first frame yields to the cut.
  raw.sort((a, b) => a.frame - b.frame || (a.kind === "whoosh" ? -1 : 1));
  const cues: SfxCue[] = [];
  for (const cue of raw) {
    const last = cues[cues.length - 1];
    if (last && cue.frame - last.frame < minGap) continue;
    cues.push(cue);
  }
  return cues;
}
