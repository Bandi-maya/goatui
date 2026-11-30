"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { motion, useReducedMotion } from "framer-motion";

export interface MoonStripPropsCatalog extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** first day shown */
  start?: Date;
  days?: number;
  title?: string;
  onChange?: (date: Date, phase: string) => void;
}

const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];
const SYNODIC = 29.530588853;
// A known new moon: 2000-01-06 18:14 UTC
const NEW_MOON = Date.UTC(2000, 0, 6, 18, 14);

function phaseOf(d: Date) {
  const days = (Date.UTC(d.getFullYear(), d.getMonth(), d.getDate(), 12) - NEW_MOON) / 86400000;
  return (((days / SYNODIC) % 1) + 1) % 1;
}

function nameOf(p: number) {
  if (p < 0.03 || p > 0.97) return "New moon";
  if (p < 0.22) return "Waxing crescent";
  if (p < 0.28) return "First quarter";
  if (p < 0.47) return "Waxing gibbous";
  if (p < 0.53) return "Full moon";
  if (p < 0.72) return "Waning gibbous";
  if (p < 0.78) return "Last quarter";
  return "Waning crescent";
}

function Moon({ p, size = 24 }: { p: number; size?: number }) {
  const r = 10;
  const rx = Math.abs(Math.cos(2 * Math.PI * p)) * r;
  const waxing = p < 0.5;
  const crescent = p < 0.25 || p > 0.75;
  const lit = `M0,${-r} A${r},${r} 0 0 1 0,${r} A${rx.toFixed(2)},${r} 0 0 ${crescent ? 0 : 1} 0,${-r} Z`;
  return (
    <svg width={size} height={size} viewBox="-12 -12 24 24" aria-hidden="true">
      <circle r={r} className="fill-none stroke-foreground" strokeWidth="1" />
      <path d={lit} className="fill-foreground" transform={waxing ? undefined : "scale(-1,1)"} />
    </svg>
  );
}

const DAY = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const MoonStripCatalog = React.forwardRef<HTMLDivElement, MoonStripPropsCatalog>(
  ({ className, start, days = 8, title = "Moon", onChange, ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [sel, setSel] = React.useState(0);

    const list = React.useMemo(() => {
      const base = start ?? new Date();
      return Array.from({ length: days }, (_, i) => {
        const d = new Date(base.getFullYear(), base.getMonth(), base.getDate() + i);
        return { d, p: phaseOf(d) };
      });
    }, [start, days]);

    const cur = list[sel];

    return (
      <div
        ref={ref}
        className={cn(
          "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-5",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="border-b-2 border-foreground pb-2">
          <h3 className="font-serif text-xl sm:text-2xl leading-none tracking-tight text-foreground">{title}</h3>
          <p className="mt-1 font-serif text-xs sm:text-sm italic text-muted-foreground">{nameOf(cur.p)}</p>
        </div>

        <div role="radiogroup" aria-label="Day" className="mt-3 grid grid-cols-4 gap-y-3 sm:grid-cols-8">
          {list.map((x, i) => {
            const on = sel === i;
            return (
              <motion.button
                key={i}
                type="button"
                role="radio"
                aria-checked={on}
                aria-label={`${x.d.toDateString()}, ${nameOf(x.p)}`}
                whileTap={reduceMotion ? undefined : { scale: 0.96 }}
                transition={{ duration: 0.15, ease: EASE_OUT }}
                onClick={() => {
                  setSel(i);
                  onChange?.(x.d, nameOf(x.p));
                }}
                className={cn(
                  "mx-auto flex w-9 flex-col items-center gap-1 rounded-md py-1.5 outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring",
                  on ? "bg-foreground" : "hover:bg-muted"
                )}
              >
                <span className={cn("text-[10px] uppercase tracking-[0.1em]", on ? "text-background/70" : "text-muted-foreground")}>
                  {DAY[x.d.getDay()]}
                </span>
                <span className={on ? "text-background [&_.fill-foreground]:fill-background [&_.stroke-foreground]:stroke-background" : ""}>
                  <Moon p={x.p} />
                </span>
                <span className={cn("font-serif text-sm leading-none tabular-nums", on ? "text-background" : "text-foreground")}>{x.d.getDate()}</span>
              </motion.button>
            );
          })}
        </div>
      </div>
    );
  }
);
MoonStripCatalog.displayName = "MoonStripCatalog";

export { MoonStripCatalog };
export default MoonStripCatalog;
