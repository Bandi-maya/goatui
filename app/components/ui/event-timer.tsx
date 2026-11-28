"use client";

import * as React from "react";
import { clsx } from "clsx";
import { motion, useReducedMotion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { BellIcon } from "@hugeicons/core-free-icons";

export interface EventTimerProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Target date. Defaults to a moment a few days after mount. */
  target?: Date | string | number;
  title?: string;
  caption?: string;
}

// Kowalski motion rules: fast ease-out, no bounce.
const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];

const pad = (n: number) => String(n).padStart(2, "0");

const EventTimer = React.forwardRef<HTMLDivElement, EventTimerProps>(
  ({ className, target, title = "Doors open", caption = "Saturday, 7 pm", ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [end, setEnd] = React.useState<number | null>(null);
    const [now, setNow] = React.useState<number>(0);
    const [remind, setRemind] = React.useState(false);

    React.useEffect(() => {
      const t = target ? new Date(target).getTime() : Date.now() + (3 * 86400 + 4 * 3600 + 25 * 60) * 1000;
      setEnd(t);
      setNow(Date.now());
      const id = window.setInterval(() => setNow(Date.now()), 1000);
      return () => window.clearInterval(id);
    }, [target]);

    const left = end === null ? 0 : Math.max(0, end - now);
    const s = Math.floor(left / 1000);
    const parts = [
      { label: "Days", value: Math.floor(s / 86400) },
      { label: "Hrs", value: Math.floor((s % 86400) / 3600) },
      { label: "Min", value: Math.floor((s % 3600) / 60) },
      { label: "Sec", value: s % 60 },
    ];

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
          <p className="mt-1 font-serif text-xs sm:text-sm italic text-muted-foreground">{caption}</p>
        </div>

        <div role="timer" aria-live="off" className="mt-3 grid grid-cols-4 divide-x divide-border rounded-md border border-border">
          {parts.map((p) => (
            <div key={p.label} className="px-1 py-2.5 text-center">
              <p className="font-serif text-xl sm:text-3xl leading-none tabular-nums text-foreground">{end === null ? "--" : pad(p.value)}</p>
              <p className="mt-1.5 text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">{p.label}</p>
            </div>
          ))}
        </div>

        <motion.button
          type="button"
          whileTap={reduceMotion ? undefined : { scale: 0.96 }}
          onClick={() => setRemind((v) => !v)}
          aria-pressed={remind}
          className={clsx(
            "mt-3 flex w-full items-center justify-center gap-2 rounded-md border px-3 py-2 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.1em] outline-none transition-colors",
            "duration-150 focus-visible:ring-2 focus-visible:ring-ring",
            remind
              ? "border-foreground bg-foreground text-background"
              : "border-border text-muted-foreground hover:border-foreground hover:text-foreground"
          )}
        >
          <HugeiconsIcon icon={BellIcon} size={14} strokeWidth={2} />
          {remind ? "Reminder set" : "Remind me"}
        </motion.button>
      </div>
    );
  }
);
EventTimer.displayName = "EventTimer";

export { EventTimer };
export default EventTimer;
