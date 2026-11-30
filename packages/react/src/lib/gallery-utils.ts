/** Deterministic pseudo-random generator (mulberry32) so SSR and client agree. */
export function seeded(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export type GoatTone = "primary" | "accent" | "foreground" | "muted-foreground" | "success" | "warning" | "destructive";

/** Resolve a token tone to a CSS color with optional alpha. Tokens only, no palette values. */
export function tone(name: GoatTone, alpha = 1): string {
  return `hsl(var(--goat-${name}) / ${alpha})`;
}

export function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n));
}
