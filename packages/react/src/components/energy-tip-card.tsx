"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type TipEffort = "easy" | "medium" | "hard";

export interface EnergyTipCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title: string;
  detail?: string;
  /** Saving per month, as text, for example Rs 180. */
  saves: string;
  effort: TipEffort;
  onDone?: () => void;
  onDismiss?: () => void;
}

const WORD: Record<TipEffort, string> = { easy: "Easy", medium: "Medium", hard: "Hard" };
const focus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/** A saving tip. The tip, a line of detail, the monthly saving, and the effort as a word with one, two or three bars. A Done button marks it as done and a Dismiss button hides it. */
const EnergyTipCard = React.forwardRef<HTMLDivElement, EnergyTipCardProps>(({ title, detail, saves, effort, onDone, onDismiss, className, ...props }, ref) => {
  const n = effort === "easy" ? 1 : effort === "medium" ? 2 : 3;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card p-3", className)} {...props}>
      <div className="flex items-start justify-between gap-3"><p className="text-sm font-semibold text-foreground">{title}</p><p className="shrink-0 rounded-md border-2 border-foreground px-2 py-0.5 text-xs font-semibold tabular-nums text-foreground">Save {saves}/mo</p></div>
      {detail && <p className="mt-1 text-sm text-muted-foreground">{detail}</p>}
      <p className="mt-2 flex items-center gap-2 text-xs text-foreground"><span aria-hidden className="flex items-end gap-0.5">{[0, 1, 2].map((k) => <span key={k} className={cn("w-1.5 rounded-sm border border-foreground", k < n ? "bg-foreground" : "bg-transparent")} style={{ height: 6 + k * 4 }} />)}</span>Effort: <span className="font-semibold">{WORD[effort]}</span></p>
      {(onDone || onDismiss) && <div className="mt-2 flex gap-2">
        {onDone && <button type="button" onClick={onDone} className={cn("min-h-10 rounded-md border-2 border-foreground bg-foreground px-3 text-sm font-semibold text-background", focus)}>Done</button>}
        {onDismiss && <button type="button" onClick={onDismiss} className={cn("min-h-10 rounded-md px-2 text-sm text-foreground underline underline-offset-2", focus)}>Dismiss</button>}
      </div>}
    </div>
  );
});
EnergyTipCard.displayName = "EnergyTipCard";

export { EnergyTipCard };
