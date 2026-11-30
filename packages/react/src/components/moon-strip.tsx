import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { EASE_OUT, TAP } from "../lib/date-shared";

export interface MoonStripProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** First day shown. Defaults to today. */
  start?: Date;
  days?: number;
  title?: string;
  onChange?: (date: Date, phase: string) => void;
}

const SYNODIC = 29.530588853;
const NEW_MOON = Date.UTC(2000, 0, 6, 18, 14); // known new moon
const DAY = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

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

/** Migration of gallery MoonStrip (app/components/ui/moon-strip). Date strip with lunar phases. */
export const MoonStrip = React.forwardRef<HTMLDivElement, MoonStripProps>(function MoonStrip(
  { className, start, days = 8, title = "Moon", onChange, ...props }, ref
) {
  const reduceMotion = useReducedMotion();
  const [sel, setSel] = React.useState(0);

  const list = React.useMemo(() => {
    const base = start ?? new Date();
    return Array.from({ length: days }, (_, i) => {
      const d = new Date(base.getFullYear(), base.getMonth(), base.getDate() + i);
      return { d, p: phaseOf(d) };
    });
  }, [start, days]);
  const cur = list[Math.min(sel, list.length - 1)];

  return (
    <div ref={ref} className={cn("w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-4", "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]", className)} {...props}>
      <div className="mb-3 flex items-end justify-between gap-3 border-b-2 border-foreground pb-2">
        <h3 className="font-serif text-xl leading-none tracking-tight text-foreground sm:text-2xl">{title}</h3>
        <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">{cur ? nameOf(cur.p) : ""}</span>
      </div>
      <div className="flex gap-1 overflow-x-auto">
        {list.map((it, i) => {
          const isSel = i === sel;
          return (
            <motion.button
              key={it.d.toDateString()}
              type="button"
              whileTap={reduceMotion ? undefined : TAP}
              onClick={() => { setSel(i); onChange?.(it.d, nameOf(it.p)); }}
              aria-pressed={isSel}
              className={cn(
                "flex min-w-11 flex-1 flex-col items-center gap-1 rounded-md border px-1 py-2 transition-colors duration-150",
                FOCUS_RING,
                isSel ? "border-foreground bg-foreground text-background" : "border-border text-foreground hover:bg-muted"
              )}
            >
              <span className={cn("text-[9px] font-semibold uppercase tracking-[0.14em]", isSel ? "text-background/70" : "text-muted-foreground")}>{DAY[it.d.getDay()]}</span>
              <Moon p={it.p} />
              <span className="text-[11px] tabular-nums">{it.d.getDate()}</span>
            </motion.button>
          );
        })}
      </div>
      <motion.p
        key={sel}
        initial={reduceMotion ? false : { opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.15, ease: EASE_OUT }}
        className="mt-3 border-t border-border pt-2.5 text-center font-serif text-sm italic text-foreground"
      >
        {cur ? `${cur.d.toLocaleDateString(undefined, { month: "short", day: "numeric" })} · ${nameOf(cur.p)}` : ""}
      </motion.p>
    </div>
  );
});
