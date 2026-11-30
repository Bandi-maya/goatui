"use client";

import * as React from "react";

const UNITS: [Intl.RelativeTimeFormatUnit, number][] = [
  ["year", 31536000], ["month", 2592000], ["week", 604800], ["day", 86400], ["hour", 3600], ["minute", 60], ["second", 1],
];

/** "3 hours ago" style text. Pure: pass now for stable output. */
export function formatRelativeTime(value: Date | string | number, now: number = Date.now(), locale?: string, numeric: "auto" | "always" = "auto"): string {
  const t = new Date(value).getTime();
  if (Number.isNaN(t)) return "";
  const diff = Math.round((t - now) / 1000);
  const abs = Math.abs(diff);
  const fmt = new Intl.RelativeTimeFormat(locale, { numeric });
  if (abs < 5) return fmt.format(0, "second");
  for (const [unit, secs] of UNITS) {
    if (abs >= secs) return fmt.format(Math.trunc(diff / secs), unit);
  }
  return fmt.format(0, "second");
}

export interface RelativeTimeProps extends Omit<React.TimeHTMLAttributes<HTMLTimeElement>, "children" | "dateTime"> {
  value: Date | string | number;
  locale?: string;
  numeric?: "auto" | "always";
  /** Re-render every this many ms. 0 turns updates off. Default 60000. */
  updateInterval?: number;
  /** Fixed "now", mostly for tests and screenshots. Turns updates off. */
  now?: number;
}

/** A time element with relative text. The full date is in the title and the datetime attribute. */
export const RelativeTime = React.forwardRef<HTMLTimeElement, RelativeTimeProps>(({ value, locale, numeric = "auto", updateInterval = 60000, now, ...props }, ref) => {
  const [tick, setTick] = React.useState(0);
  React.useEffect(() => {
    if (now !== undefined || updateInterval <= 0) return;
    const id = setInterval(() => setTick((x) => x + 1), updateInterval);
    return () => clearInterval(id);
  }, [now, updateInterval]);
  void tick;
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return null;
  return (
    <time ref={ref} dateTime={d.toISOString()} title={d.toLocaleString(locale)} suppressHydrationWarning {...props}>
      {formatRelativeTime(d, now ?? Date.now(), locale, numeric)}
    </time>
  );
});
RelativeTime.displayName = "RelativeTime";
