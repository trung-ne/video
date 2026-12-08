/**
 * Language-aware fonts for CJK videos.
 *
 * Components set their own `'Segoe UI', …, sans-serif` stacks and Segoe has no
 * CJK glyphs, so Chrome falls back per character. Without a `lang` it renders
 * Han characters with the Chinese font (Microsoft YaHei) even in a Japanese
 * video — wrong glyph shapes (骨, 直…). With lang="ja" alone it picks the thin
 * Yu Gothic. So the video root carries `lang` plus one rule forcing a stack
 * whose CJK face matches Segoe's weight. Latin text still renders in Segoe UI
 * because it stays first in every stack.
 *
 * Shorts burn the hook with ffmpeg drawtext, which needs one font file that
 * covers the script — chosen here too.
 */

type Cjk = "ja" | "ko" | "zh";

const CSS_STACK: Record<Cjk, string> = {
  ja: "'Segoe UI', 'Yu Gothic UI', 'Yu Gothic', sans-serif",
  ko: "'Segoe UI', 'Malgun Gothic', sans-serif",
  zh: "'Segoe UI', 'Microsoft YaHei UI', 'Microsoft YaHei', sans-serif",
};

const HTML_LANG: Record<Cjk, string> = { ja: "ja", ko: "ko", zh: "zh-CN" };

/** Bold faces for drawtext (Windows system fonts). .ttc index 0 is the bold face. */
const SHORTS_FONT: Record<Cjk, string> = {
  ja: "C:/Windows/Fonts/YuGothB.ttc",
  ko: "C:/Windows/Fonts/malgunbd.ttf",
  zh: "C:/Windows/Fonts/msyhbd.ttc",
};
export const DEFAULT_SHORTS_FONT = "C:/Windows/Fonts/segoeuib.ttf";

function base(lang?: string | null): string | undefined {
  const b = String(lang ?? "").trim().toLowerCase().split(/[-_]/)[0];
  return b || undefined;
}
function cjk(lang?: string | null): Cjk | undefined {
  const b = base(lang);
  return b === "ja" || b === "ko" || b === "zh" ? b : undefined;
}

/**
 * Spoken language, e.g. "ja". Accepts the compiled Timeline (`language`, what
 * the renderer receives) and the on-disk SceneTimeline (alignment provenance).
 */
export function timelineLanguage(timeline: unknown): string | undefined {
  const t = timeline as { language?: string; timingProvenance?: { subtitleTiming?: { language?: string } } } | undefined;
  return base(t?.language ?? t?.timingProvenance?.subtitleTiming?.language);
}

/** Value for the root element's `lang` attribute. */
export function htmlLang(lang?: string | null): string | undefined {
  const c = cjk(lang);
  return c ? HTML_LANG[c] : base(lang);
}

/** Global CSS forcing the matching CJK face, or undefined when none is needed. */
export function scriptFontCss(lang?: string | null): string | undefined {
  const c = cjk(lang);
  if (!c) return undefined;
  const sel = `[lang|="${c}"], [lang|="${c}"] *`;
  return `${sel} { font-family: ${CSS_STACK[c]} !important; }`;
}

export function shortsFontFile(lang?: string | null): string {
  const c = cjk(lang);
  return c ? SHORTS_FONT[c] : DEFAULT_SHORTS_FONT;
}

/** Languages written without spaces between words: wrap per character. */
export function wrapsPerCharacter(lang?: string | null): boolean {
  const b = base(lang);
  return b === "ja" || b === "zh";
}
