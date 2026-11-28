"use client";

import * as React from "react";
import { clsx } from "clsx";
import { useReducedMotion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { Calendar01Icon } from "@hugeicons/core-free-icons";

export interface CountdownProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  target?: Date; // defaults to 3 days 4 hours from first render
  title?: string;
  doneLabel?: string;
  onChange?: (msLeft: number) => void;
}

const pad = (n: number) => String(n).padStart(2, "0");

const Countdown = React.forwardRef<HTMLDivElement, CountdownProps>(
  ({ className, target, title = "Launch day", doneLabel = "It has started", onChange, ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [end, setEnd] = React.useState<number | null>(target ? target.getTime() : null);
    const [now, setNow] = React.useState<number | null>(null);
    React.useEffect(() => {
      if (end === null) setEnd(Date.now() + (3 * 24 + 4) * 3600 * 1000 + 25 * 60 * 1000);
    }, [end]);
    React.useEffect(() => {
      const tick = () => setNow(Date.now());
      tick();
      const t = setInterval(tick, 1000);
      return () => clearInterval(t);
    }, []);

    const left = end !== null && now !== null ? Math.max(0, end - now) : null;
    React.useEffect(() => {
      if (left !== null) onChange?.(left);
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [left === 0]);

    const s = left === null ? 0 : Math.floor(left / 1000);
    const parts = [
      { label: "Days", value: pad(Math.floor(s / 86400)) },
      { label: "Hrs", value: pad(Math.floor((s % 86400) / 3600)) },
      { label: "Min", value: pad(Math.floor((s % 3600) / 60)) },
      { label: "Sec", value: pad(s % 60) },
    ];
    const date = end !== null ? new Date(end).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" }) : "";

    return (
      <div
        ref={ref}
        className={clsx(
          "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-4",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={Calendar01Icon} size={13} />
          </span>
          <div className="min-w-0">
            <h3 className="truncate text-sm sm:text-base font-bold tracking-tight text-foreground">{title}</h3>
            <p className="text-[10px] sm:text-[11px] text-muted-foreground">{date || "\u00A0"}</p>
          </div>
        </div>

        {left === 0 ? (
          <p className="mt-3 rounded-md border border-primary/40 bg-primary/5 px-2.5 py-3 text-center text-xs font-semibold text-foreground">
            {doneLabel}
          </p>
        ) : (
          <div
            className="mt-3 grid grid-cols-4 gap-1.5 sm:gap-2"
            role="timer"
            aria-live="off"
            aria-label={parts.map((p) => `${p.value} ${p.label}`).join(" ")}
          >
            {parts.map((p) => (
              <div
                key={p.label}
                className="flex min-w-0 flex-col items-center rounded-md border border-border bg-muted/40 py-2 sm:py-3"
              >
                <span
                  className={clsx(
                    "text-base sm:text-2xl font-bold tabular-nums leading-none text-foreground",
                    !reduceMotion && "transition-opacity duration-150"
                  )}
                >
                  {left !== null ? p.value : "--"}
                </span>
                <span className="mt-1 text-[8px] sm:text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
                  {p.label}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }
);
Countdown.displayName = "Countdown";

export { Countdown };
export default Countdown;
