// Shorts: vertical promo clips cut from an already rendered long video.
//
// The agent hand-picks the moments (projects/<id>/shorts.ts) — this module only
// resolves those picks against the compiled timeline so every cut lands on a
// scene boundary (never mid-word) and validates the result. Nothing here
// scores or selects scenes automatically.

export interface ShortSpec {
  /** File-safe id; output is output/<project>/shorts/<id>.mp4. */
  id: string;
  /** Big text shown above the video for the whole short. Keep it short. */
  hook: string;
  /** Inclusive scene-id ranges, played in the order given. */
  ranges: Array<[string, string]>;
  /** End-card line shown over the last seconds. Falls back to the file default. */
  cta?: string;
}

export interface TimelineSceneLike {
  id: string;
  startFrame: number;
  durationFrames: number;
  narration?: string;
}

export interface ShortSegment {
  fromScene: string;
  toScene: string;
  startSeconds: number;
  durationSeconds: number;
}

export interface ShortPlan {
  id: string;
  hook: string;
  cta: string;
  segments: ShortSegment[];
  totalSeconds: number;
  warnings: string[];
}

export const SHORT_SOFT_MAX_SECONDS = 60;
export const SHORT_HARD_MAX_SECONDS = 180;
export const SHORT_MIN_SECONDS = 8;
export const HOOK_MAX_CHARS = 60;
export const CTA_MAX_CHARS = 48;

const SAFE_ID = /^[a-z0-9][a-z0-9-]{0,47}$/;

export function planShort(
  spec: ShortSpec,
  scenes: TimelineSceneLike[],
  fps: number,
  defaultCta: string,
): ShortPlan {
  const where = `short "${spec.id}"`;
  if (!SAFE_ID.test(spec.id)) {
    throw new Error(`${where}: id must be lowercase letters, digits and dashes (max 48).`);
  }
  const hook = (spec.hook ?? "").trim();
  if (!hook) throw new Error(`${where}: hook is empty.`);
  if (hook.length > HOOK_MAX_CHARS) {
    throw new Error(`${where}: hook is ${hook.length} chars; keep it ≤ ${HOOK_MAX_CHARS}.`);
  }
  const cta = (spec.cta ?? defaultCta).trim();
  if (cta.length > CTA_MAX_CHARS) {
    throw new Error(`${where}: cta is ${cta.length} chars; keep it ≤ ${CTA_MAX_CHARS}.`);
  }
  if (!Array.isArray(spec.ranges) || spec.ranges.length === 0) {
    throw new Error(`${where}: needs at least one scene range.`);
  }

  const index = new Map(scenes.map((scene, i) => [scene.id, i]));
  const used = new Set<number>();
  const segments: ShortSegment[] = spec.ranges.map(([from, to], r) => {
    const a = index.get(from);
    const b = index.get(to);
    if (a === undefined) throw new Error(`${where}: range ${r + 1} starts at unknown scene "${from}".`);
    if (b === undefined) throw new Error(`${where}: range ${r + 1} ends at unknown scene "${to}".`);
    if (b < a) throw new Error(`${where}: range ${r + 1} runs backwards (${from} comes after ${to}).`);
    for (let i = a; i <= b; i++) {
      if (used.has(i)) throw new Error(`${where}: scene "${scenes[i].id}" appears in two ranges.`);
      used.add(i);
    }
    const startFrame = scenes[a].startFrame;
    const endFrame = scenes[b].startFrame + scenes[b].durationFrames;
    return {
      fromScene: from,
      toScene: to,
      startSeconds: startFrame / fps,
      durationSeconds: (endFrame - startFrame) / fps,
    };
  });

  const totalSeconds = segments.reduce((sum, s) => sum + s.durationSeconds, 0);
  if (totalSeconds > SHORT_HARD_MAX_SECONDS) {
    throw new Error(`${where}: ${totalSeconds.toFixed(1)}s exceeds the ${SHORT_HARD_MAX_SECONDS}s Shorts limit.`);
  }
  if (totalSeconds < SHORT_MIN_SECONDS) {
    throw new Error(`${where}: ${totalSeconds.toFixed(1)}s is too short to stand alone (min ${SHORT_MIN_SECONDS}s).`);
  }
  const warnings: string[] = [];
  if (totalSeconds > SHORT_SOFT_MAX_SECONDS) {
    warnings.push(`${where}: ${totalSeconds.toFixed(1)}s — over ${SHORT_SOFT_MAX_SECONDS}s, retention usually drops.`);
  }
  return { id: spec.id, hook, cta, segments, totalSeconds, warnings };
}

export function planShorts(
  specs: ShortSpec[],
  scenes: TimelineSceneLike[],
  fps: number,
  defaultCta: string,
): ShortPlan[] {
  const seen = new Set<string>();
  return specs.map((spec) => {
    if (seen.has(spec.id)) throw new Error(`Duplicate short id "${spec.id}".`);
    seen.add(spec.id);
    return planShort(spec, scenes, fps, defaultCta);
  });
}

/** Full-width CJK characters (kana, Han, Hangul, full-width forms). */
const WIDE = /[ᄀ-ᇿ⺀-鿿가-힯豈-﫿＀-￯]/;
/** Must not start a line (closing punctuation, small kana, prolonged sound mark). */
const NO_START = /^[、。，．！？：；」』）〕】〉》ー…‥・ぁぃぅぇぉっゃゅょゎァィゥェォッャュョヮヵヶ%％,.!?:;)\]]$/;
/** Must not end a line (opening brackets). */
const NO_END = /^[「『（〔【〈《(\[]$/;

/** Width in Latin-character units: a CJK glyph is about two Segoe characters wide. */
export function textUnits(s: string): number {
  let n = 0;
  for (const ch of s) n += WIDE.test(ch) ? 2 : 1;
  return n;
}

interface Token { text: string; space: boolean }

function tokenize(text: string, perCharacter: boolean): Token[] {
  const tokens: Token[] = [];
  text.trim().split(/\s+/).filter(Boolean).forEach((word, wi) => {
    if (!perCharacter) { tokens.push({ text: word, space: wi > 0 }); return; }
    let run = "";
    let first = true;
    const flush = () => { if (run) { tokens.push({ text: run, space: first && wi > 0 }); first = false; run = ""; } };
    for (const ch of word) {
      if (WIDE.test(ch) || NO_START.test(ch) || NO_END.test(ch)) {
        flush();
        tokens.push({ text: ch, space: first && wi > 0 });
        first = false;
      } else run += ch;
    }
    flush();
  });
  // Line-breaking rules (kinsoku): glue no-start tokens to the previous one,
  // no-end tokens to the next one.
  const glued: Token[] = [];
  for (const t of tokens) {
    const prev = glued[glued.length - 1];
    if (prev && !t.space && (NO_START.test(t.text) || NO_END.test(prev.text.slice(-1)))) prev.text += t.text;
    else glued.push({ ...t });
  }
  return glued;
}

/**
 * Greedy wrap for the hook/CTA. drawtext cannot wrap, so lines are pre-split;
 * `maxChars` is a width budget in bold-Segoe characters (CJK glyphs count 2).
 * `perCharacter` (ja/zh, written without spaces) allows a break between any
 * two characters, honouring basic kinsoku rules. An explicit "\n" in the text
 * forces a break there (for ja/zh hooks where greedy breaking would split a phrase).
 */
export function wrapText(text: string, maxChars: number, maxLines: number, perCharacter = false): string[] {
  const lines: string[] = [];
  for (const segment of text.split("\n")) {
    let line = "";
    for (const tok of tokenize(segment, perCharacter)) {
      const next = line ? `${line}${tok.space ? " " : ""}${tok.text}` : tok.text;
      if (textUnits(next) <= maxChars || !line) {
        line = next;
      } else {
        lines.push(line);
        line = tok.text;
      }
    }
    if (line) lines.push(line);
  }
  if (lines.length > maxLines) {
    throw new Error(`"${text}" needs ${lines.length} lines at this size; shorten it to fit ${maxLines}.`);
  }
  return lines;
}
