"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CountdownBannerProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  "aria-label": string;
  title?: string;
  /** Target instant. */
  target: Date | string | number;
  /** Text once the target passes. */
  doneLabel?: string;
  ctaLabel?: string;
  ctaHref?: string;
}

function diffParts(target: number, now: number) {
  const ms = Math.max(0, target - now);
  const s = Math.floor(ms / 1000);
  return {
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60,
    done: ms === 0,
  };
}

/** Countdown banner: days/hours/minutes/seconds ticking toward the event. */
const CountdownBanner = React.forwardRef<HTMLElement, CountdownBannerProps>(
  ({ className, "aria-label": ariaLabel, title, target, doneLabel = "We are live", ctaLabel, ctaHref = "#", ...props }, ref) => {
    const t = React.useMemo(() => new Date(target).getTime(), [target]);
    const [now, setNow] = React.useState(() => Date.now());
    React.useEffect(() => {
      const id = setInterval(() => setNow(Date.now()), 1000);
      return () => clearInterval(id);
    }, []);
    const p = diffParts(t, now);
    const cells: [number, string][] = [
      [p.days, "days"],
      [p.hours, "hrs"],
      [p.minutes, "min"],
      [p.seconds, "sec"],
    ];
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
        <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
          <div className="rounded-2xl bg-primary px-5 py-8 text-center text-primary-foreground sm:px-8">
            {title && <h2 className="text-balance text-xl font-semibold tracking-tight sm:text-2xl">{title}</h2>}
            {p.done ? (
              <p className="mt-3 text-sm font-medium">{doneLabel}</p>
            ) : (
              <div role="timer" aria-label={ariaLabel} className={cn("flex items-start justify-center gap-3 sm:gap-5", title && "mt-4")}>
                {cells.map(([v, label]) => (
                  <div key={label} className="w-14 sm:w-16">
                    <p className="text-2xl font-semibold tabular-nums tracking-tight sm:text-4xl">{String(v).padStart(2, "0")}</p>
                    <p className="mt-0.5 text-[10px] uppercase tracking-widest text-primary-foreground/70">{label}</p>
                  </div>
                ))}
              </div>
            )}
            {ctaLabel && (
              <a
                href={ctaHref}
                className="mt-5 inline-flex min-h-11 items-center rounded-xl bg-primary-foreground px-5 text-sm font-medium text-primary transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {ctaLabel}
              </a>
            )}
          </div>
        </div>
      </section>
    );
  }
);
CountdownBanner.displayName = "CountdownBanner";

export { CountdownBanner };
