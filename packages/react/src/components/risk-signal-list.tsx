"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CloseIcon, ring } from "./crm-bits";

export type RiskLevel = "low" | "medium" | "high";
export interface RiskSignal { id: string; label: string; detail?: string; level: RiskLevel }
export interface RiskSignalListProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  signals: RiskSignal[];
  heading?: string;
  /** Called with the id when a signal is dismissed. */
  onDismissSignal?: (id: string) => void;
}

const lv: Record<RiskLevel, { w: string; c: string; o: number }> = {
  high: { w: "High", c: "bg-red-500/15 text-red-800 dark:text-red-300", o: 0 },
  medium: { w: "Medium", c: "bg-amber-500/15 text-amber-800 dark:text-amber-300", o: 1 },
  low: { w: "Low", c: "bg-muted text-muted-foreground", o: 2 },
};

/** Churn warning signs for one account, highest level first. Each row says what happened and how serious it is, and can be dismissed once handled. */
const RiskSignalList = React.forwardRef<HTMLElement, RiskSignalListProps>(({ signals, heading = "Risk signals", onDismissSignal, className, ...props }, ref) => {
  const sorted = [...signals].sort((a, b) => lv[a.level].o - lv[b.level].o);
  return (
    <section ref={ref} aria-label={heading} className={cn("w-[26rem] max-w-full", className)} {...props}>
      <h3 className="m-0 mb-2 text-sm font-semibold">{heading}</h3>
      {sorted.length === 0 ? <p className="m-0 rounded-2xl bg-muted px-4 py-3 text-sm text-muted-foreground">No open signals.</p> : (
        <ul className="m-0 list-none rounded-3xl border border-border bg-card p-0">
          {sorted.map((s) => (
            <li key={s.id} className="flex list-none items-start gap-3 border-b border-border px-4 py-3 last:border-b-0">
              <span className={cn("mt-0.5 w-[4.75rem] shrink-0 rounded-full px-2.5 py-1 text-center text-xs font-medium", lv[s.level].c)}>{lv[s.level].w}<span className="sr-only"> risk</span></span>
              <div className="min-w-0 flex-1"><p className="m-0 text-sm font-medium text-foreground">{s.label}</p>{s.detail && <p className="m-0 mt-0.5 text-xs text-muted-foreground">{s.detail}</p>}</div>
              {onDismissSignal && <button type="button" aria-label={"Dismiss: " + s.label} onClick={() => onDismissSignal(s.id)} className={cn("-my-2 -mr-2 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-muted-foreground [@media(hover:hover)]:hover:bg-muted", ring)}><CloseIcon className="h-4 w-4" /></button>}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
});
RiskSignalList.displayName = "RiskSignalList";
export { RiskSignalList };
