"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { motion, useReducedMotion } from "framer-motion";

export interface RotaSlot {
  day: string;
  person: string;
}

export interface ChoreRotaProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  slots?: RotaSlot[];
  title?: string;
  subtitle?: string;
  onChange?: (slots: RotaSlot[]) => void;
}

const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];

const DEFAULT_SLOTS: RotaSlot[] = [
  { day: "Mon", person: "Asha" },
  { day: "Tue", person: "Ben" },
  { day: "Wed", person: "Chloe" },
  { day: "Thu", person: "Dev" },
  { day: "Fri", person: "Asha" },
];

const ChoreRota = React.forwardRef<HTMLDivElement, ChoreRotaProps>(
  ({ className, slots = DEFAULT_SLOTS, title = "Dishes", subtitle = "Tap two days to swap", onChange, ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [list, setList] = React.useState(slots);
    const [first, setFirst] = React.useState<number | null>(null);

    const tap = (i: number) => {
      if (first === null) return setFirst(i);
      if (first === i) return setFirst(null);
      const next = list.map((s) => ({ ...s }));
      const a = next[first].person;
      next[first].person = next[i].person;
      next[i].person = a;
      setList(next);
      setFirst(null);
      onChange?.(next);
    };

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
          <p className="mt-1 font-serif text-xs sm:text-sm italic text-muted-foreground">{subtitle}</p>
        </div>

        <ul className="mt-1 divide-y divide-dashed divide-border">
          {list.map((s, i) => {
            const on = first === i;
            return (
              <li key={s.day}>
                <motion.button
                  type="button"
                  aria-pressed={on}
                  whileTap={reduceMotion ? undefined : { scale: 0.98 }}
                  transition={{ duration: 0.15, ease: EASE_OUT }}
                  onClick={() => tap(i)}
                  className={cn(
                    "flex w-full items-baseline gap-3 px-1.5 py-2.5 text-left outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring",
                    on ? "bg-foreground text-background" : "text-foreground"
                  )}
                >
                  <span className={cn("w-8 shrink-0 text-[10px] uppercase tracking-[0.14em]", on ? "text-background/70" : "text-muted-foreground")}>
                    {s.day}
                  </span>
                  <motion.span
                    key={s.person + i}
                    initial={reduceMotion ? false : { opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2, ease: EASE_OUT }}
                    className="min-w-0 flex-1 truncate font-serif text-base"
                  >
                    {s.person}
                  </motion.span>
                </motion.button>
              </li>
            );
          })}
        </ul>
      </div>
    );
  }
);
ChoreRota.displayName = "ChoreRota";

export { ChoreRota };
export default ChoreRota;
