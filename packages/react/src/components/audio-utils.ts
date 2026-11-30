/** 75 becomes "1:15", 3725 becomes "1:02:05". Negative and NaN become "0:00". */
export function formatClock(seconds: number): string {
  const s = Number.isFinite(seconds) ? Math.max(0, Math.floor(seconds)) : 0;
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
  const p = (n: number) => String(n).padStart(2, "0");
  return h > 0 ? `${h}:${p(m)}:${p(sec)}` : `${m}:${p(sec)}`;
}

/** "12 min left", "45 sec left", or "Played" at the end. */
export function formatTimeLeft(duration: number, position: number): string {
  const left = Math.max(0, duration - position);
  if (left <= 0) return "Played";
  if (left < 60) return `${Math.ceil(left)} sec left`;
  const m = Math.round(left / 60);
  return m >= 60 ? `${Math.floor(m / 60)} hr ${m % 60} min left` : `${m} min left`;
}

/** Index of the last item whose start is at or before t, or -1 before the first. Items must be sorted by start. */
export function activeIndexAt(starts: readonly number[], t: number): number {
  let lo = 0, hi = starts.length - 1, ans = -1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (starts[mid] <= t) { ans = mid; lo = mid + 1; } else hi = mid - 1;
  }
  return ans;
}

/** Reduce peak data to n bars by taking the max of each bucket. Always returns n values in 0..1. */
export function resamplePeaks(peaks: readonly number[], n: number): number[] {
  if (n <= 0) return [];
  if (peaks.length === 0) return Array(n).fill(0);
  const out: number[] = [];
  for (let i = 0; i < n; i++) {
    const a = Math.floor((i * peaks.length) / n);
    const b = Math.max(a + 1, Math.floor(((i + 1) * peaks.length) / n));
    let m = 0;
    for (let j = a; j < b && j < peaks.length; j++) m = Math.max(m, peaks[j]);
    out.push(Math.min(1, Math.max(0, m)));
  }
  return out;
}

/** Linear level (0..1) to dBFS. 0 becomes -Infinity. */
export function levelToDb(level: number): number {
  return level <= 0 ? -Infinity : 20 * Math.log10(Math.min(1, level));
}
