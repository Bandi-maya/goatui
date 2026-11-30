"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface LiveVisitorCounterProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Current number of visitors. The parent owns the number; this only displays it. */
  count: number;
  /** What the count means. */
  noun?: string;
}

/** A live visitor pill: a pulsing dot (still under reduced motion), and a count that rolls digit by digit when it changes. Screen readers hear one polite update. */
const LiveVisitorCounter = React.forwardRef<HTMLDivElement, LiveVisitorCounterProps>(({ count, noun = "people viewing now", className, ...props }, ref) => {
  const digits = String(Math.max(Math.round(count), 0)).split("");
  return (
    <div ref={ref} role="status" aria-live="polite" aria-label={count + " " + noun} className={cn("inline-flex h-9 items-center gap-2 rounded-full border border-border bg-card pl-3 pr-4 text-sm text-muted-foreground", className)} {...props}>
      <span aria-hidden className="relative flex h-2 w-2"><span className="absolute inset-0 rounded-full bg-emerald-500 opacity-60 motion-safe:animate-ping" /><span className="relative h-2 w-2 rounded-full bg-emerald-500" /></span>
      <span aria-hidden className="inline-flex font-semibold tabular-nums text-foreground">{digits.map((d, i) => (
        <span key={digits.length - i} className="relative inline-block h-5 w-[0.62em] overflow-hidden text-center leading-5"><span className="block transition-transform duration-300 ease-out motion-reduce:transition-none" style={{ transform: "translateY(" + -Number(d) * 20 + "px)" }}>{[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => <span key={n} className="block h-5">{n}</span>)}</span></span>
      ))}</span>
      <span aria-hidden>{noun}</span>
    </div>
  );
});
LiveVisitorCounter.displayName = "LiveVisitorCounter";

export { LiveVisitorCounter };
