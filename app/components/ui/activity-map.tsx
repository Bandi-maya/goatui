"use client";

import * as React from "react";
import { clsx } from "clsx";
import { motion, useReducedMotion } from "framer-motion";

export interface HeatmapDatum {
  date: string; // ISO yyyy-mm-dd
  count: number;
}

export interface ActivityMapProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue" | "onSelect"> {
  data?: HeatmapDatum[];
  title?: string;
  unit?: string;
  weeks?: number; // total weeks on sm and up
  onSelect?: (datum: HeatmapDatum) => void;
}

// Kowalski motion rules: fast ease-out, no bounce.
const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];
const MOBILE_WEEKS = 8; // newest weeks kept below sm
const LEVELS = ["bg-muted", "bg-primary/20", "bg-primary/40", "bg-primary/65", "bg-primary"];
const DAY_LABELS = ["Mon", "", "Wed", "", "Fri", "", ""];

const iso = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

// Deterministic sample so server and client markup match.
function sampleData(end: Date, weeks: number): HeatmapDatum[] {
  const out: HeatmapDatum[] = [];
  const total = weeks * 7;
  for (let i = 0; i < total; i++) {
    const d = new Date(end);
    d.setDate(d.getDate() - i);
    const wave = Math.sin(i * 0.9) + Math.cos(i * 0.37);
    const wk = d.getDay() === 0 || d.getDay() === 6 ? -0.8 : 0;
    const v = Math.round((wave + wk + 1.2) * 2.2);
    out.push({ date: iso(d), count: Math.max(0, v) });
  }
  return out;
}

const level = (n: number) => (n <= 0 ? 0 : n <= 2 ? 1 : n <= 4 ? 2 : n <= 6 ? 3 : 4);

const ActivityMap = React.forwardRef<HTMLDivElement, ActivityMapProps>(
  ({ className, data, title = "Activity", unit = "commits", weeks = 26, onSelect, ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const today = React.useMemo(() => {
      const t = new Date();
      t.setHours(0, 0, 0, 0);
      return t;
    }, []);
    const map = React.useMemo(() => {
      const m = new Map<string, number>();
      (data ?? sampleData(today, weeks)).forEach((d) => m.set(d.date, d.count));
      return m;
    }, [data, today, weeks]);

    // Grid starts on the Monday `weeks - 1` weeks before this week's Monday.
    const start = React.useMemo(() => {
      const d = new Date(today);
      d.setDate(d.getDate() - ((d.getDay() + 6) % 7) - (weeks - 1) * 7);
      return d;
    }, [today, weeks]);

    const columns = Array.from({ length: weeks }, (_, w) =>
      Array.from({ length: 7 }, (_, r) => {
        const d = new Date(start);
        d.setDate(d.getDate() + w * 7 + r);
        return { d, key: iso(d), future: d > today };
      })
    );

    const [selected, setSelected] = React.useState<string | null>(null);
    const total = columns.flat().reduce((s, c) => s + (c.future ? 0 : map.get(c.key) ?? 0), 0);
    const selCount = selected ? map.get(selected) ?? 0 : null;
    const selLabel = selected
      ? new Date(selected + "T00:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric" })
      : "";

    return (
      <div
        ref={ref}
        className={clsx(
          "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-4",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex flex-col gap-0.5">
          <h3 className="text-sm sm:text-base font-bold tracking-tight text-foreground">{title}</h3>
          <p className="text-[10px] sm:text-[11px] text-muted-foreground tabular-nums">
            {selected ? `${selCount} ${unit} on ${selLabel}` : `${total} ${unit} recently`}
          </p>
        </div>

        <div className="mt-3 flex gap-1.5">
          <div className="flex flex-col gap-[3px] pt-[1px]" aria-hidden>
            {DAY_LABELS.map((l, i) => (
              <span key={i} className="h-3 text-[8px] sm:text-[9px] leading-3 text-muted-foreground/70">
                {l}
              </span>
            ))}
          </div>
          <div className="flex min-w-0 gap-[3px]" role="grid" aria-label={`${title} heatmap`}>
            {columns.map((col, w) => (
              <div
                key={w}
                className={clsx("flex-col gap-[3px]", w < weeks - MOBILE_WEEKS ? "hidden sm:flex" : "flex")}
                role="row"
              >
                {col.map((c, r) => {
                  const n = c.future ? 0 : map.get(c.key) ?? 0;
                  const isSel = selected === c.key;
                  return (
                    <motion.button
                      key={c.key}
                      type="button"
                      role="gridcell"
                      disabled={c.future}
                      aria-label={`${c.key}: ${n} ${unit}`}
                      title={`${c.key}: ${n} ${unit}`}
                      onClick={() => {
                        setSelected(isSel ? null : c.key);
                        onSelect?.({ date: c.key, count: n });
                      }}
                      whileTap={reduceMotion ? undefined : { scale: 0.85 }}
                      transition={{ duration: 0.15, ease: EASE_OUT }}
                      className={clsx(
                        "h-3 w-3 rounded-[3px] outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring",
                        c.future ? "bg-transparent" : LEVELS[level(n)],
                        isSel && "ring-2 ring-foreground ring-offset-1 ring-offset-card"
                      )}
                      data-row={r}
                    />
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-3 flex items-center justify-end gap-1 text-[10px] text-muted-foreground">
          <span className="mr-0.5">Less</span>
          {LEVELS.map((l) => (
            <span key={l} className={clsx("h-2.5 w-2.5 rounded-[3px]", l)} />
          ))}
          <span className="ml-0.5">More</span>
        </div>
      </div>
    );
  }
);
ActivityMap.displayName = "ActivityMap";

export { ActivityMap };
export default ActivityMap;
