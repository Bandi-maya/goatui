"use client";

import * as React from "react";
import { clsx } from "clsx";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { Tick01Icon } from "@hugeicons/core-free-icons";

export interface StampCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  total?: number;
  initial?: number;
  reward?: string;
  title?: string;
  subtitle?: string;
  onChange?: (stamps: number) => void;
}

const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];

const StampCard = React.forwardRef<HTMLDivElement, StampCardProps>(
  ({ className, total = 8, initial = 3, reward = "Free coffee", title = "Stamps", subtitle = "Visits", onChange, ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [n, setN] = React.useState(Math.min(initial, total));
    const full = n >= total;

    const set = (v: number) => {
      setN(v);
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
            <p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-muted-foreground">{subtitle}</p>
          </div>
          <span className="shrink-0 text-[10px] uppercase tracking-[0.14em] tabular-nums text-muted-foreground">
            {n} / {total}
          </span>
        </div>

        <div className="mt-3 grid grid-cols-4 justify-items-center gap-y-2">
          {Array.from({ length: total }, (_, i) => {
            const on = i < n;
            return (
              <span
                key={i}
                className={clsx(
                  "flex h-8 w-8 items-center justify-center rounded-md border text-[10px] tabular-nums transition-colors duration-150",
                  on ? "border-foreground bg-foreground text-background" : "border-dashed border-border text-muted-foreground"
                )}
              >
                <AnimatePresence initial={false} mode="wait">
                  {on ? (
                    <motion.span
                      key="t"
                      initial={reduceMotion ? false : { opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.18, ease: EASE_OUT }}
                      className="flex"
                    >
                      <HugeiconsIcon icon={Tick01Icon} size={14} />
                    </motion.span>
                  ) : (
                    <span key="n">{i + 1}</span>
                  )}
                </AnimatePresence>
              </span>
            );
          })}
        </div>

        <div className="mt-3 flex items-center justify-between gap-2 border-t border-dashed border-border pt-2">
          <p className="min-w-0 truncate font-serif text-base text-foreground">{full ? reward : `${total - n} to go`}</p>
          <motion.button
            type="button"
            whileTap={reduceMotion ? undefined : { scale: 0.96 }}
            transition={{ duration: 0.15, ease: EASE_OUT }}
            onClick={() => set(full ? 0 : n + 1)}
            className="h-7 w-16 shrink-0 rounded-md border border-foreground bg-foreground text-[10px] uppercase tracking-[0.12em] text-background outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {full ? "Reset" : "Stamp"}
          </motion.button>
        </div>
      </div>
    );
  }
);
StampCard.displayName = "StampCard";

export { StampCard };
export default StampCard;
