"use client";

import * as React from "react";
import { clsx } from "clsx";
import { motion, useReducedMotion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { Tick01Icon } from "@hugeicons/core-free-icons";

export interface GateStep {
  id: string;
  label: string;
  note?: string;
}

export interface GateCheckProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  steps?: GateStep[];
  title?: string;
  subtitle?: string;
  onChange?: (done: number) => void;
}

const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];

const DEFAULT_STEPS: GateStep[] = [
  { id: "a", label: "Check in", note: "Opens 24h before" },
  { id: "b", label: "Bag drop", note: "Desk 14" },
  { id: "c", label: "Security", note: "Liquids out" },
  { id: "d", label: "Gate", note: "Boards 18:40" },
];

const GateCheck = React.forwardRef<HTMLDivElement, GateCheckProps>(
  ({ className, steps = DEFAULT_STEPS, title = "Departure", subtitle = "Flight 482", onChange, ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [done, setDone] = React.useState(1);
    const complete = done >= steps.length;

    const go = (n: number) => {
      const v = Math.max(0, Math.min(steps.length, n));
      setDone(v);
      onChange?.(v);
    };

    return (
      <div
        ref={ref}
        className={clsx(
          "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-5",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-end justify-between gap-2 border-b-2 border-foreground pb-2">
          <div className="min-w-0">
            <h3 className="font-serif text-xl sm:text-2xl leading-none tracking-tight text-foreground">{title}</h3>
            <p className="mt-1 truncate text-[10px] uppercase tracking-[0.14em] text-muted-foreground">{subtitle}</p>
          </div>
          <span className="shrink-0 text-[10px] uppercase tracking-[0.14em] tabular-nums text-muted-foreground">
            {done}/{steps.length}
          </span>
        </div>

        <div className="mt-2 flex gap-1" aria-hidden>
          {steps.map((s, i) => (
            <span key={s.id} className={clsx("h-0.5 flex-1 transition-colors duration-200", i < done ? "bg-foreground" : "bg-border")} />
          ))}
        </div>

        <ol className="mt-1 divide-y divide-dashed divide-border">
          {steps.map((s, i) => {
            const isDone = i < done;
            const isNext = i === done;
            return (
              <li key={s.id} className="flex items-center gap-2 py-2.5">
                <span
                  className={clsx(
                    "flex h-5 w-5 shrink-0 items-center justify-center rounded-md border text-[10px] tabular-nums transition-colors duration-150",
                    isDone ? "border-transparent bg-foreground text-background" : isNext ? "border-foreground text-foreground" : "border-border text-muted-foreground"
                  )}
                >
                  {isDone ? <HugeiconsIcon icon={Tick01Icon} size={12} /> : i + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <p className={clsx("truncate font-serif text-base leading-tight", isDone ? "text-muted-foreground line-through" : "text-foreground")}>{s.label}</p>
                  {s.note && <p className="mt-0.5 truncate text-[10px] uppercase tracking-[0.12em] text-muted-foreground">{s.note}</p>}
                </div>
              </li>
            );
          })}
        </ol>

        <div className="flex justify-end gap-1 border-t border-dashed border-border pt-2">
          <motion.button
            type="button"
            aria-label="Undo step"
            disabled={done === 0}
            whileTap={reduceMotion ? undefined : { scale: 0.96 }}
            transition={{ duration: 0.15, ease: EASE_OUT }}
            onClick={() => go(done - 1)}
            className="h-7 w-16 rounded-md border border-border text-[10px] uppercase tracking-[0.12em] text-foreground outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-40"
          >
            Undo
          </motion.button>
          <motion.button
            type="button"
            aria-label="Complete step"
            disabled={complete}
            whileTap={reduceMotion ? undefined : { scale: 0.96 }}
            transition={{ duration: 0.15, ease: EASE_OUT }}
            onClick={() => go(done + 1)}
            className="h-7 w-16 rounded-md bg-foreground text-[10px] uppercase tracking-[0.12em] text-background outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-40"
          >
            {complete ? "Done" : "Next"}
          </motion.button>
        </div>
      </div>
    );
  }
);
GateCheck.displayName = "GateCheck";

export { GateCheck };
export default GateCheck;
