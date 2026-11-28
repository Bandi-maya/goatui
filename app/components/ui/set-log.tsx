"use client";

import * as React from "react";
import { clsx } from "clsx";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { Tick01Icon, Add01Icon } from "@hugeicons/core-free-icons";

export interface WorkoutSet {
  id: number;
  reps: number;
  weight: number;
  done?: boolean;
}

export interface SetLogProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  sets?: WorkoutSet[];
  title?: string;
  unit?: string;
  onChange?: (sets: WorkoutSet[]) => void;
}

// Kowalski motion rules: fast ease-out, no bounce.
const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];

const DEFAULT_SETS: WorkoutSet[] = [
  { id: 1, reps: 8, weight: 60, done: true },
  { id: 2, reps: 8, weight: 60, done: true },
  { id: 3, reps: 6, weight: 65 },
];

const SetLog = React.forwardRef<HTMLDivElement, SetLogProps>(
  ({ className, sets = DEFAULT_SETS, title = "Back squat", unit = "kg", onChange, ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [rows, setRows] = React.useState<WorkoutSet[]>(sets);

    const commit = (next: WorkoutSet[]) => {
      setRows(next);
      onChange?.(next);
    };
    const toggle = (id: number) => commit(rows.map((r) => (r.id === id ? { ...r, done: !r.done } : r)));
    const add = () => {
      const last = rows[rows.length - 1];
      commit([...rows, { id: (last?.id ?? 0) + 1, reps: last?.reps ?? 8, weight: last?.weight ?? 20 }]);
    };

    const volume = rows.filter((r) => r.done).reduce((a, r) => a + r.reps * r.weight, 0);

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
        <div className="border-b-2 border-foreground pb-2">
          <h3 className="font-serif text-xl sm:text-2xl leading-none tracking-tight text-foreground">{title}</h3>
          <p className="mt-1 font-serif text-xs sm:text-sm italic tabular-nums text-muted-foreground">
            {volume.toLocaleString("en-US")} {unit} lifted
          </p>
        </div>

        <ul className="mt-1 divide-y divide-dashed divide-border">
          <AnimatePresence initial={false}>
            {rows.map((r, i) => (
              <motion.li
                key={r.id}
                initial={reduceMotion ? false : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.18, ease: EASE_OUT }}
                className="flex items-center gap-3 py-2.5"
              >
                <span className="w-5 shrink-0 font-serif text-xl sm:text-2xl leading-none tabular-nums text-muted-foreground">{i + 1}</span>
                <div className="min-w-0 flex-1">
                  <p className={clsx("whitespace-nowrap font-serif text-base sm:text-xl leading-tight tabular-nums transition-colors duration-150", r.done ? "text-muted-foreground" : "text-foreground")}>
                    {r.reps} <span className="text-muted-foreground">&times;</span> {r.weight}
                    <span className="ml-1 text-xs italic text-muted-foreground">{unit}</span>
                  </p>
                </div>
                <motion.button
                  type="button"
                  whileTap={reduceMotion ? undefined : { scale: 0.96 }}
                  onClick={() => toggle(r.id)}
                  aria-pressed={!!r.done}
                  aria-label={r.done ? `Undo set ${i + 1}` : `Complete set ${i + 1}`}
                  className={clsx(
                    "flex h-7 w-7 shrink-0 items-center justify-center rounded-md border outline-none transition-colors duration-150",
                    "focus-visible:ring-2 focus-visible:ring-ring",
                    r.done
                      ? "border-foreground bg-foreground text-background"
                      : "border-border text-muted-foreground hover:border-foreground hover:text-foreground"
                  )}
                >
                  <HugeiconsIcon icon={Tick01Icon} size={14} strokeWidth={2} />
                </motion.button>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>

        <motion.button
          type="button"
          whileTap={reduceMotion ? undefined : { scale: 0.96 }}
          onClick={add}
          className="mt-2 flex w-full items-center justify-center gap-2 rounded-md border border-border px-3 py-2 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.1em] text-muted-foreground outline-none transition-colors duration-150 hover:border-foreground hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
        >
          <HugeiconsIcon icon={Add01Icon} size={14} strokeWidth={2} />
          Add set
        </motion.button>
      </div>
    );
  }
);
SetLog.displayName = "SetLog";

export { SetLog };
export default SetLog;
