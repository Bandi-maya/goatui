"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type PestSeverity = "watch" | "act";

export interface PestAlertBannerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  pest: string;
  severity: PestSeverity;
  /** Plants affected. */
  plants?: readonly string[];
  /** What to do, one line. */
  advice?: string;
  onTreat?: () => void;
  onDismiss?: () => void;
}

const focus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/** A pest warning. Watch is a light outline, Act now is a heavy filled border with the word in capitals, and both use a role so screen readers announce them. It lists the plants hit, one line of advice, a Treat button and a Dismiss button. */
const PestAlertBanner = React.forwardRef<HTMLDivElement, PestAlertBannerProps>(({ pest, severity, plants = [], advice, onTreat, onDismiss, className, ...props }, ref) => {
  const act = severity === "act";
  return (
    <div ref={ref} role={act ? "alert" : "status"} className={cn("w-full max-w-md rounded-md bg-card p-3", act ? "border-4 border-foreground" : "border-2 border-border", className)} {...props}>
      <div className="flex items-start gap-2">
        <svg aria-hidden viewBox="0 0 20 20" className="mt-0.5 h-5 w-5 shrink-0 text-foreground" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round"><path d="M10 2.5l8 14.5H2z" /><path d="M10 8v4M10 14.5h.01" /></svg>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-foreground"><span className={cn("mr-2 rounded-md border border-foreground px-1.5 text-xs", act ? "bg-foreground text-background" : "text-foreground")}>{act ? "ACT NOW" : "Watch"}</span>{pest}</p>
          {plants.length > 0 && <p className="mt-1 text-xs text-muted-foreground">Seen on {plants.join(", ")}.</p>}
          {advice && <p className="mt-1 text-sm text-foreground">{advice}</p>}
          {(onTreat || onDismiss) && <div className="mt-2 flex gap-2">
            {onTreat && <button type="button" onClick={onTreat} className={cn("min-h-10 rounded-md border-2 border-foreground bg-foreground px-3 text-sm font-semibold text-background", focus)}>Treat</button>}
            {onDismiss && <button type="button" onClick={onDismiss} className={cn("min-h-10 rounded-md px-2 text-sm text-foreground underline underline-offset-2", focus)}>Dismiss</button>}
          </div>}
        </div>
      </div>
    </div>
  );
});
PestAlertBanner.displayName = "PestAlertBanner";

export { PestAlertBanner };
