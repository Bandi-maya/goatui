/** Parse #rgb, #rrggbb (with or without #) into [r, g, b] 0 to 255. Returns null for anything else. */
export function parseHex(input: string): [number, number, number] | null {
  const m = input.trim().replace(/^#/, "");
  if (/^[0-9a-f]{3}$/i.test(m)) return [0, 1, 2].map((i) => parseInt(m[i] + m[i], 16)) as [number, number, number];
  if (/^[0-9a-f]{6}$/i.test(m)) return [0, 2, 4].map((i) => parseInt(m.slice(i, i + 2), 16)) as [number, number, number];
  return null;
}

/** WCAG relative luminance, 0 to 1. */
export function relativeLuminance([r, g, b]: [number, number, number]): number {
  const f = (v: number) => { const s = v / 255; return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4; };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}

/** WCAG contrast ratio between two hex colors, 1 to 21. Returns null if either color cannot be parsed. */
export function contrastRatio(foreground: string, background: string): number | null {
  const a = parseHex(foreground), b = parseHex(background);
  if (!a || !b) return null;
  const la = relativeLuminance(a), lb = relativeLuminance(b);
  const hi = Math.max(la, lb), lo = Math.min(la, lb);
  return (hi + 0.05) / (lo + 0.05);
}

export type WcagLevel = "AAA" | "AA" | "fail";

/** Level for normal text (4.5 AA, 7 AAA) or large text (3 AA, 4.5 AAA). Use the raw ratio, not a rounded one. */
export function wcagLevel(ratio: number, large = false): WcagLevel {
  const [aa, aaa] = large ? [3, 4.5] : [4.5, 7];
  return ratio >= aaa ? "AAA" : ratio >= aa ? "AA" : "fail";
}
