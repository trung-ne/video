export interface TextFit {
  fontSize: number;
  lines: string[];
  fits: boolean;
}

function glyphUnits(value: string): number {
  return Array.from(value).reduce((sum, char) => {
    if (/\s/u.test(char)) return sum + 0.32;
    if (/[A-Z0-9]/u.test(char)) return sum + 0.62;
    if (/[^\u0000-\u024f]/u.test(char)) return sum + 0.92;
    return sum + 0.54;
  }, 0);
}

function wrapWords(text: string, fontSize: number, maxWidth: number): string[] {
  const words = text.trim().split(/\s+/u).filter(Boolean);
  if (words.length === 0) return [];
  const lines: string[] = [];
  let line = words[0];
  for (const word of words.slice(1)) {
    const candidate = `${line} ${word}`;
    if (glyphUnits(candidate) * fontSize <= maxWidth) line = candidate;
    else {
      lines.push(line);
      line = word;
    }
  }
  lines.push(line);
  return lines.length < 2 ? lines : balanceLines(words, lines.length, fontSize);
}

// Greedy wrapping strands one syllable on the last line ("nghi / ngờ"), which in
// Vietnamese splits a two-syllable word. Keep the greedy line count but choose
// the breaks that minimise the widest line; that width never exceeds greedy's,
// so a text that fit still fits.
function balanceLines(words: string[], lineCount: number, fontSize: number): string[] {
  const n = words.length;
  const width = (from: number, to: number) => glyphUnits(words.slice(from, to).join(" ")) * fontSize;
  // best[k][i] = minimal widest line when the first i words fill k lines.
  const best: number[][] = Array.from({ length: lineCount + 1 }, () => Array(n + 1).fill(Infinity));
  const cut: number[][] = Array.from({ length: lineCount + 1 }, () => Array(n + 1).fill(0));
  best[0][0] = 0;
  for (let k = 1; k <= lineCount; k++) {
    for (let i = k; i <= n; i++) {
      for (let j = k - 1; j < i; j++) {
        const value = Math.max(best[k - 1][j], width(j, i));
        if (value < best[k][i]) { best[k][i] = value; cut[k][i] = j; }
      }
    }
  }
  const out: string[] = [];
  for (let k = lineCount, i = n; k > 0; k--) {
    const j = cut[k][i];
    out.unshift(words.slice(j, i).join(" "));
    i = j;
  }
  return out;
}

/** Deterministic, word-safe fitting shared by render components and gates. */
export function fitTextToBox(
  text: string,
  preferredFontSize: number,
  minFontSize: number,
  maxWidth: number,
  maxHeight: number,
  maxLines = 3,
  lineHeight = 1.22,
): TextFit {
  const minimum = Math.max(8, Math.min(preferredFontSize, minFontSize));
  for (let fontSize = preferredFontSize; fontSize >= minimum; fontSize -= 1) {
    const lines = wrapWords(text, fontSize, maxWidth);
    const widest = Math.max(0, ...lines.map((line) => glyphUnits(line) * fontSize));
    const height = lines.length * fontSize * lineHeight;
    if (lines.length <= maxLines && widest <= maxWidth && height <= maxHeight) {
      return { fontSize, lines, fits: true };
    }
  }
  return { fontSize: minimum, lines: wrapWords(text, minimum, maxWidth), fits: false };
}
