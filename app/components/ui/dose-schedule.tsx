"use client";

import * as React from "react";
import { clsx } from "clsx";
import { motion, useReducedMotion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { Tick01Icon } from "@hugeicons/core-free-icons";

export interface Dose {
  id: string | number;
  name: string;
  amount: string; // "1 tablet"
  taken?: boolean;
}

export interface DoseGroup {
  label: string; // "Morning"
  time: string; // "08:00"
  doses: Dose[];
}

export interface DoseScheduleProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  groups?: DoseGroup[];
  title?: string;
  onChange?: (takenIds: Array<string | number>) => void;
}

const DEFAULT_GROUPS: DoseGroup[] = [
  {
    label: "Morning",
    time: "08:00",
    doses: [
      { id: 1, name: "Vitamin D", amount: "1 tablet", taken: true },
      { id: 2, name: "Iron", amount: "1 capsule" },
    ],
  },
  { label: "Noon", time: "13:00", doses: [{ id: 3, name: "Omega 3", amount: "2 softgels" }] },
  { label: "Night", time: "21:30", doses: [{ id: 4, name: "Magnesium", amount: "1 tablet" }] },
];

const DoseSchedule = React.forwardRef<HTMLDivElement, DoseScheduleProps>(
  ({ className, groups = DEFAULT_GROUPS, title = "Today", onChange, ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const all = groups.flatMap((g) => g.doses);
    const [taken, setTaken] = React.useState<Set<string | number>>(
      () => new Set(all.filter((d) => d.taken).map((d) => d.id))
    );

    const toggle = (id: string | number) =>
      setTaken((prev) => {
        const next = new Set(prev);
        if (next.has(id)) next.delete(id);
        else next.add(id);
        onChange?.(Array.from(next));
        return next;
      });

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
          <h3 className="font-serif text-xl sm:text-2xl leading-none tracking-tight text-foreground">{title}</h3>
          <p className="whitespace-nowrap font-serif text-xs sm:text-sm italic tabular-nums text-muted-foreground">
            {taken.size} of {all.length} taken
          </p>
        </div>

        {groups.map((g) => (
          <section key={g.label} className="mt-3" aria-label={g.label}>
            <div className="flex items-baseline justify-between gap-2">
              <h4 className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.12em] text-foreground">{g.label}</h4>
              <span className="font-serif text-xs sm:text-sm italic tabular-nums text-muted-foreground">{g.time}</span>
            </div>
            <ul className="mt-1 divide-y divide-dashed divide-border border-t border-border">
              {g.doses.map((d) => {
                const on = taken.has(d.id);
                return (
                  <li key={d.id} className="flex items-center gap-3 py-2">
                    <div className="min-w-0 flex-1">
                      <p className={clsx("truncate text-xs sm:text-sm font-semibold leading-snug transition-colors duration-150", on ? "text-muted-foreground line-through decoration-1" : "text-foreground")}>
                        {d.name}
                      </p>
                      <p className="whitespace-nowrap font-serif text-xs sm:text-sm italic text-muted-foreground">{d.amount}</p>
                    </div>
                    <motion.button
                      type="button"
                      whileTap={reduceMotion ? undefined : { scale: 0.96 }}
                      onClick={() => toggle(d.id)}
                      aria-pressed={on}
                      aria-label={on ? `Undo ${d.name}` : `Mark ${d.name} as taken`}
                      className={clsx(
                        "flex h-7 w-7 shrink-0 items-center justify-center rounded-md border outline-none transition-colors duration-150",
                        "focus-visible:ring-2 focus-visible:ring-ring",
                        on
                          ? "border-foreground bg-foreground text-background"
                          : "border-border text-muted-foreground hover:border-foreground hover:text-foreground"
                      )}
                    >
                      <HugeiconsIcon icon={Tick01Icon} size={14} strokeWidth={2} />
                    </motion.button>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    );
  }
);
DoseSchedule.displayName = "DoseSchedule";

export { DoseSchedule };
export default DoseSchedule;
