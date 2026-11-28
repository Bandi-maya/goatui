"use client";

import * as React from "react";
import { clsx } from "clsx";
import { motion, useReducedMotion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { Tick01Icon } from "@hugeicons/core-free-icons";

export interface ParcelStep {
  label: string;
  time: string;
}

export interface ParcelTrackProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  steps?: ParcelStep[];
  /** Number of completed steps. */
  defaultProgress?: number;
  title?: string;
  reference?: string;
  onChange?: (progress: number) => void;
}

// Kowalski motion rules: fast ease-out, no bounce.
const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];

const DEFAULT_STEPS: ParcelStep[] = [
  { label: "Packed", time: "Mon 09:10" },
  { label: "Shipped", time: "Mon 17:45" },
  { label: "At depot", time: "Tue 06:20" },
  { label: "Out for delivery", time: "Tue 08:05" },
  { label: "Delivered", time: "Tue 13:30" },
];

const ParcelTrack = React.forwardRef<HTMLDivElement, ParcelTrackProps>(
  ({ className, steps = DEFAULT_STEPS, defaultProgress = 3, title = "Parcel", reference = "No. 48213", onChange, ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [progress, setProgress] = React.useState(defaultProgress);
    const complete = progress >= steps.length;

    const advance = () => {
      const next = complete ? 1 : progress + 1;
      setProgress(next);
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
          <h3 className="font-serif text-xl sm:text-2xl leading-none tracking-tight text-foreground">{title}</h3>
          <p className="whitespace-nowrap font-serif text-xs sm:text-sm italic tabular-nums text-muted-foreground">{reference}</p>
        </div>

        <ol className="mt-3">
          {steps.map((s, i) => {
            const done = i < progress;
            const current = i === progress - 1;
            const last = i === steps.length - 1;
            return (
              <li key={s.label} className="relative flex gap-3 pb-4 last:pb-0">
                {!last && (
                  <span
                    aria-hidden
                    className={clsx("absolute left-[9px] top-5 bottom-0 w-px transition-colors duration-200", i < progress - 1 ? "bg-foreground" : "bg-border")}
                  />
                )}
                <span
                  className={clsx(
                    "relative z-10 mt-0.5 flex h-[19px] w-[19px] shrink-0 items-center justify-center rounded-full border transition-colors duration-200",
                    done ? "border-foreground bg-foreground text-background" : "border-border bg-card text-transparent"
                  )}
                >
                  {done && <HugeiconsIcon icon={Tick01Icon} size={11} strokeWidth={2.5} />}
                </span>
                <div className="min-w-0 flex-1">
                  <p className={clsx("text-xs sm:text-sm font-semibold leading-snug", done ? "text-foreground" : "text-muted-foreground")}>
                    {s.label}
                  </p>
                  <p className={clsx("font-serif text-xs sm:text-sm italic tabular-nums", current ? "text-primary" : "text-muted-foreground")}>
                    {done ? s.time : "Pending"}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>

        <motion.button
          type="button"
          whileTap={reduceMotion ? undefined : { scale: 0.96 }}
          onClick={advance}
          className="mt-3 w-full rounded-md border border-border px-3 py-2 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.1em] text-muted-foreground outline-none transition-colors duration-150 hover:border-foreground hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
        >
          {complete ? "Start over" : "Next update"}
        </motion.button>
      </div>
    );
  }
);
ParcelTrack.displayName = "ParcelTrack";

export { ParcelTrack };
export default ParcelTrack;
