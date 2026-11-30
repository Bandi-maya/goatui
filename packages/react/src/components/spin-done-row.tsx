"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SpinDoneRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Machine as written. */
  machine: string;
  /** Minutes since the cycle finished, from the machine. */
  minutesAgo: number;
  /** Minutes the shop says a load may sit, as it states it. */
  graceMinutes: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A finished load row. The machine, and the state in words (Finished 12 min ago, still inside) with a tick. The frame turns to the warning token once the load has sat longer than the shop's stated minutes (Finished 25 min ago, past the 20 min the shop allows). Minutes are props, nothing is moved or fined. */
const SpinDoneRow = React.forwardRef<HTMLDivElement, SpinDoneRowProps>(({ machine, minutesAgo, graceMinutes, className, ...props }, ref) => {
  const over = minutesAgo > graceMinutes;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[over ? "warning" : "success"], className)} {...props}>
      <p className="text-sm font-semibold text-foreground">{machine}</p>
      <p role="status" className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{over ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{over ? `Finished ${minutesAgo} min ago, past the ${graceMinutes} min the shop allows` : `Finished ${minutesAgo} min ago, still inside`}</p>
    </div>
  );
});
SpinDoneRow.displayName = "SpinDoneRow";

export { SpinDoneRow };
