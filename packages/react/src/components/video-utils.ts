/** 1200 becomes "1.2K", 1500000 becomes "1.5M". Negative and NaN become "0". */
export function compactCount(n: number): string {
  if (!Number.isFinite(n) || n <= 0) return "0";
  if (n < 1000) return String(Math.floor(n));
  const units: [number, string][] = [[1e9, "B"], [1e6, "M"], [1e3, "K"]];
  for (const [v, s] of units) {
    if (n >= v) {
      const x = n / v;
      return `${x >= 100 || Number.isInteger(Math.round(x * 10) / 10) ? Math.round(x) : (Math.round(x * 10) / 10).toFixed(1)}${s}`;
    }
  }
  return String(n);
}

/** Share of the video watched, 0..1. Zero duration gives 0. */
export function watchedFraction(position: number, duration: number): number {
  if (!(duration > 0) || !Number.isFinite(position)) return 0;
  return Math.min(1, Math.max(0, position / duration));
}

/** Chapter widths as fractions of the duration, in order. Chapters must be sorted. Out-of-range starts are clamped. */
export function chapterSpans(starts: readonly number[], duration: number): { from: number; to: number }[] {
  if (!(duration > 0)) return starts.map(() => ({ from: 0, to: 0 }));
  return starts.map((s, i) => {
    const from = Math.min(1, Math.max(0, s / duration));
    const next = i + 1 < starts.length ? starts[i + 1] : duration;
    return { from, to: Math.min(1, Math.max(from, next / duration)) };
  });
}
