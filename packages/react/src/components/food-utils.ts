const FRACTIONS: [number, string][] = [[1 / 8, "⅛"], [1 / 4, "¼"], [1 / 3, "⅓"], [3 / 8, "⅜"], [1 / 2, "½"], [5 / 8, "⅝"], [2 / 3, "⅔"], [3 / 4, "¾"], [7 / 8, "⅞"]];

/** Scale a quantity from one serving count to another. Returns 0 for invalid input. */
export function scaleQuantity(quantity: number, from: number, to: number): number {
  if (!(from > 0) || !(to >= 0) || !Number.isFinite(quantity)) return 0;
  return (quantity * to) / from;
}

/** Cooking-friendly number: 1.5 becomes "1½", 0.33 becomes "⅓", 12.4 becomes "12.4". Falls back to one decimal. */
export function formatQuantity(n: number): string {
  if (!Number.isFinite(n) || n <= 0) return "0";
  if (n >= 10) return String(Math.round(n * 10) / 10);
  const whole = Math.floor(n);
  const frac = n - whole;
  if (frac < 0.06) return String(whole);
  if (frac > 0.94) return String(whole + 1);
  const hit = FRACTIONS.find(([v]) => Math.abs(v - frac) < 0.04);
  if (hit) return `${whole || ""}${hit[1]}`;
  return String(Math.round(n * 10) / 10);
}

/** 90 becomes "1:30", 3725 becomes "1:02:05". */
export function formatDuration(totalSeconds: number): string {
  const s = Math.max(0, Math.round(totalSeconds));
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
  const pad = (x: number) => String(x).padStart(2, "0");
  return h > 0 ? `${h}:${pad(m)}:${pad(sec)}` : `${m}:${pad(sec)}`;
}

/** 75 minutes becomes "1 hr 15 min". */
export function formatMinutes(minutes: number): string {
  const m = Math.round(minutes);
  if (m < 60) return `${m} min`;
  const h = Math.floor(m / 60), r = m % 60;
  return r ? `${h} hr ${r} min` : `${h} hr`;
}
