"use client";

import * as React from "react";
import { clsx } from "clsx";
import { motion, useReducedMotion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { FavouriteIcon } from "@hugeicons/core-free-icons";

export interface LineupAct {
  id: string;
  time: string;
  name: string;
}
export interface LineupStage {
  label: string;
  acts: LineupAct[];
}

export interface LineupProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  stages?: LineupStage[];
  title?: string;
  subtitle?: string;
  onChange?: (starred: string[]) => void;
}

const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];

const DEFAULT_STAGES: LineupStage[] = [
  {
    label: "Main",
    acts: [
      { id: "m1", time: "17:00", name: "Lowtide" },
      { id: "m2", time: "18:30", name: "Naya Roy" },
      { id: "m3", time: "20:15", name: "The Pylons" },
    ],
  },
  {
    label: "Tent",
    acts: [
      { id: "t1", time: "16:30", name: "Oro" },
      { id: "t2", time: "18:00", name: "Kite Club" },
      { id: "t3", time: "21:00", name: "Dj Mehr" },
    ],
  },
];

const Lineup = React.forwardRef<HTMLDivElement, LineupProps>(
  ({ className, stages = DEFAULT_STAGES, title = "Saturday", subtitle = "Lineup", onChange }, ref) => {
    const reduceMotion = useReducedMotion();
    const [stage, setStage] = React.useState(0);
    const [starred, setStarred] = React.useState<string[]>([]);

    const toggle = (id: string) => {
      const next = starred.includes(id) ? starred.filter((s) => s !== id) : [...starred, id];
      setStarred(next);
      onChange?.(next);
    };

    return (
      <div
        ref={ref}
        className={clsx(
          "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-5",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
      >
        <div className="flex items-end justify-between gap-2 border-b-2 border-foreground pb-2">
          <div className="min-w-0">
            <h3 className="font-serif text-xl sm:text-2xl leading-none tracking-tight text-foreground">{title}</h3>
            <p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-muted-foreground">{subtitle}</p>
          </div>
          <span className="shrink-0 text-[10px] uppercase tracking-[0.14em] tabular-nums text-muted-foreground">{starred.length} saved</span>
        </div>

        <div role="tablist" className="mt-2 flex gap-4 border-b border-border">
          {stages.map((s, i) => (
            <button
              key={s.label}
              type="button"
              role="tab"
              aria-selected={stage === i}
              onClick={() => setStage(i)}
              className={clsx(
                "relative -mb-px pb-2 text-[10px] uppercase tracking-[0.14em] outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring",
                stage === i ? "text-foreground" : "text-muted-foreground"
              )}
            >
              {s.label}
              {stage === i && <span className="absolute inset-x-0 bottom-0 h-0.5 bg-foreground" />}
            </button>
          ))}
        </div>

        <motion.ul
          key={stage}
          initial={reduceMotion ? false : { opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, ease: EASE_OUT }}
          className="divide-y divide-dashed divide-border"
        >
          {stages[stage].acts.map((a) => {
            const on = starred.includes(a.id);
            return (
              <li key={a.id} className="flex items-center gap-2 py-2.5">
                <span className="min-w-0 flex-1">
                  <span className="block text-[10px] uppercase tracking-[0.12em] tabular-nums text-muted-foreground">{a.time}</span>
                  <span className="block truncate font-serif text-base text-foreground">{a.name}</span>
                </span>
                <motion.button
                  type="button"
                  aria-label={`Save ${a.name}`}
                  aria-pressed={on}
                  whileTap={reduceMotion ? undefined : { scale: 0.96 }}
                  transition={{ duration: 0.15, ease: EASE_OUT }}
                  onClick={() => toggle(a.id)}
                  className={clsx(
                    "flex h-7 w-7 shrink-0 items-center justify-center rounded-md border outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring",
                    on ? "border-foreground bg-foreground text-background" : "border-border text-muted-foreground hover:text-foreground"
                  )}
                >
                  <HugeiconsIcon icon={FavouriteIcon} size={14} />
                </motion.button>
              </li>
            );
          })}
        </motion.ul>
      </div>
    );
  }
);
Lineup.displayName = "Lineup";

export { Lineup };
export default Lineup;
