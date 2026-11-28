"use client";

import * as React from "react";
import { clsx } from "clsx";
import { motion, useReducedMotion } from "framer-motion";

export interface SeatRowsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  rows?: string[];
  seatsPerRow?: number;
  taken?: string[];
  title?: string;
  subtitle?: string;
  onChange?: (selected: string[]) => void;
}

const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];

const SeatRows = React.forwardRef<HTMLDivElement, SeatRowsProps>(
  (
    {
      className,
      rows = ["A", "B", "C", "D"],
      seatsPerRow = 6,
      taken = ["A2", "B4", "B5", "C1", "D6"],
      title = "Seats",
      subtitle = "Screen 2",
      onChange,
      ...props
    },
    ref
  ) => {
    const reduceMotion = useReducedMotion();
    const [selected, setSelected] = React.useState<string[]>([]);

    const toggle = (id: string) => {
      const next = selected.includes(id) ? selected.filter((s) => s !== id) : [...selected, id];
      setSelected(next);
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
        {...props}
      >
        <div className="flex items-end justify-between gap-2 border-b-2 border-foreground pb-2">
          <div className="min-w-0">
            <h3 className="font-serif text-xl sm:text-2xl leading-none tracking-tight text-foreground">{title}</h3>
            <p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-muted-foreground">{subtitle}</p>
          </div>
          <span className="shrink-0 text-[10px] uppercase tracking-[0.14em] tabular-nums text-muted-foreground">{selected.length} chosen</span>
        </div>

        <div className="mt-3 border-b border-foreground pb-1 text-center text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Screen</div>

        <div className="mt-3 space-y-2">
          {rows.map((r) => (
            <div key={r} className="flex items-center gap-2">
              <span className="w-3 shrink-0 font-serif text-sm text-muted-foreground">{r}</span>
              <div className="flex flex-1 justify-between">
                {Array.from({ length: seatsPerRow }, (_, i) => {
                  const id = `${r}${i + 1}`;
                  const isTaken = taken.includes(id);
                  const on = selected.includes(id);
                  return (
                    <motion.button
                      key={id}
                      type="button"
                      aria-label={`Seat ${id}${isTaken ? ", taken" : ""}`}
                      aria-pressed={on}
                      disabled={isTaken}
                      whileTap={reduceMotion || isTaken ? undefined : { scale: 0.96 }}
                      transition={{ duration: 0.15, ease: EASE_OUT }}
                      onClick={() => toggle(id)}
                      className={clsx(
                        "h-5 w-5 rounded-md border text-[9px] tabular-nums outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring sm:h-7 sm:w-7 sm:text-[10px]",
                        isTaken && "border-border bg-muted text-transparent",
                        !isTaken && on && "border-foreground bg-foreground text-background",
                        !isTaken && !on && "border-border text-muted-foreground hover:border-foreground hover:text-foreground"
                      )}
                    >
                      {i + 1}
                    </motion.button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }
);
SeatRows.displayName = "SeatRows";

export { SeatRows };
export default SeatRows;
