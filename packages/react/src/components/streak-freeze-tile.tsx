"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface StreakFreezeTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Current streak in days. */
  days: number;
  /** Freezes held. */
  held: number;
  /** Most freezes you can hold. */
  max?: number;
  /** True when a freeze is active for today. */
  active?: boolean;
  onUseFreeze?: () => void;
}

/** A tile for streak protection. The streak days, freezes held drawn as shield slots and counted in words, and a button to use one. When a freeze is active it says so and the button is off. */
const StreakFreezeTile = React.forwardRef<HTMLDivElement, StreakFreezeTileProps>(({ days, held, max = 2, active = false, onUseFreeze, className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full max-w-xs rounded-md border border-border bg-card p-4", className)} {...props}>
    <p className="text-3xl font-semibold tabular-nums text-foreground">{days}<span className="ml-1 text-sm font-normal text-muted-foreground">day streak</span></p>
    <div className="mt-2 flex items-center gap-1.5" aria-hidden>{Array.from({ length: max }, (_, i) => <svg key={i} viewBox="0 0 20 22" className="h-7 w-6 text-foreground" fill={i < held ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeDasharray={i < held ? undefined : "3 2"}><path d="M10 2l7 3v6c0 5-3 8-7 9-4-1-7-4-7-9V5z" /></svg>)}</div>
    <p className="mt-1 text-sm text-foreground">{held} of {max} freezes held</p>
    <p className="text-xs text-muted-foreground" aria-live="polite">{active ? "A freeze protects today." : held === 0 ? "No freezes left." : "A freeze keeps your streak if you miss a day."}</p>
    <button type="button" disabled={active || held === 0} onClick={onUseFreeze} className="mt-3 min-h-10 rounded-md border-2 border-foreground px-3 text-sm font-semibold text-foreground disabled:border-border disabled:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">{active ? "Freeze on" : "Use a freeze"}</button>
  </div>
));
StreakFreezeTile.displayName = "StreakFreezeTile";

export { StreakFreezeTile };
