export type AxisStyle = "number" | "compact" | "percent" | "currency" | "duration" | "bytes";

export interface AxisFormatOptions {
  style?: AxisStyle;
  /** Fraction digits. Default: 0 for ticks, 1 when compact and the number is not whole. */
  decimals?: number;
  currency?: string;
  locale?: string;
  /** percent: true when values are already 0 to 100. Default false (0.25 is 25%). */
  percentIsWhole?: boolean;
  /** Text for null, NaN and infinite values. Default an en dash. */
  fallback?: string;
}

/** Format one axis value. Never returns "NaN" or "Infinity". */
export function formatAxisValue(value: number | null | undefined, o: AxisFormatOptions = {}): string {
  const { style = "number", decimals, currency = "USD", locale, percentIsWhole = false, fallback = "\u2013" } = o;
  if (value === null || value === undefined || !Number.isFinite(value)) return fallback;
  switch (style) {
    case "compact":
      return new Intl.NumberFormat(locale, { notation: "compact", maximumFractionDigits: decimals ?? 1 }).format(value);
    case "percent":
      return new Intl.NumberFormat(locale, { style: "percent", maximumFractionDigits: decimals ?? 0 }).format(percentIsWhole ? value / 100 : value);
    case "currency":
      return new Intl.NumberFormat(locale, { style: "currency", currency, minimumFractionDigits: 0, notation: Math.abs(value) >= 10000 ? "compact" : "standard", maximumFractionDigits: decimals ?? (Math.abs(value) >= 10000 ? 1 : 0) }).format(value);
    case "duration": {
      const s = Math.round(Math.abs(value));
      const sign = value < 0 ? "-" : "";
      if (s < 60) return `${sign}${s}s`;
      if (s < 3600) return `${sign}${Math.floor(s / 60)}m${s % 60 ? ` ${s % 60}s` : ""}`;
      const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60);
      return `${sign}${h}h${m ? ` ${m}m` : ""}`;
    }
    case "bytes": {
      const units = ["B", "KB", "MB", "GB", "TB"];
      let v = Math.abs(value), i = 0;
      while (v >= 1024 && i < units.length - 1) { v /= 1024; i++; }
      const d = decimals ?? (v < 10 && i > 0 ? 1 : 0);
      return `${value < 0 ? "-" : ""}${v.toFixed(d)} ${units[i]}`;
    }
    default:
      return new Intl.NumberFormat(locale, { maximumFractionDigits: decimals ?? 2 }).format(value);
  }
}

/** Bind options once, get a (value) => string for an axis. */
export function makeAxisFormatter(o: AxisFormatOptions = {}): (value: number | null | undefined) => string {
  return (v) => formatAxisValue(v, o);
}

/** Round tick values (1, 2, 2.5, 5, 10 steps) covering min to max. Returns [] for bad input. */
export function niceTicks(min: number, max: number, count = 5): number[] {
  if (![min, max, count].every(Number.isFinite) || count < 2) return [];
  if (min > max) [min, max] = [max, min];
  if (min === max) return [min];
  const raw = (max - min) / (count - 1);
  const mag = 10 ** Math.floor(Math.log10(raw));
  const norm = raw / mag;
  const step = (norm <= 1 ? 1 : norm <= 2 ? 2 : norm <= 2.5 ? 2.5 : norm <= 5 ? 5 : 10) * mag;
  const start = Math.floor(min / step) * step, end = Math.ceil(max / step) * step;
  const out: number[] = [];
  for (let v = start; v <= end + step / 1e6; v += step) out.push(Number(v.toFixed(10)));
  return out;
}

/** Change from previous to current as a signed percent string, "+12.5%". "n/a" when previous is 0 or invalid. */
export function formatChange(current: number, previous: number, decimals = 1): string {
  if (!Number.isFinite(current) || !Number.isFinite(previous) || previous === 0) return "n/a";
  const p = ((current - previous) / Math.abs(previous)) * 100;
  const s = p.toFixed(decimals);
  return `${p > 0 ? "+" : ""}${Number(s) === 0 ? (0).toFixed(decimals) : s}%`;
}

/** Keep a range inside [min, max], ordered, with at least minSpan between its ends. */
export function clampRange(range: [number, number], min: number, max: number, minSpan = 0): [number, number] {
  let [a, b] = range[0] <= range[1] ? range : [range[1], range[0]];
  const span = Math.min(minSpan, max - min);
  a = Math.max(min, Math.min(a, max - span));
  b = Math.min(max, Math.max(b, a + span));
  return [a, b];
}

/** Colors that stay apart on a dark or light background. No purple, no navy. */
export const SERIES_COLORS: { value: string; name: string }[] = [
  { value: "#ea580c", name: "Orange" },
  { value: "#d97706", name: "Amber" },
  { value: "#16a34a", name: "Green" },
  { value: "#0d9488", name: "Teal" },
  { value: "#0891b2", name: "Cyan" },
  { value: "#e11d48", name: "Rose" },
  { value: "#ca8a04", name: "Gold" },
  { value: "#737373", name: "Gray" },
];
