"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BatchPrepCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  dish: string;
  /** Portions made in total. */
  portions: number;
  /** Portions still left. */
  left: number;
  storage: "Fridge" | "Freezer";
  /** Days the food stays good. */
  daysLeft: number;
  /** For example Cooked Sunday. */
  cooked?: string;
  onEat?: () => void;
}

const focus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/** A batch of meal prep. One box per portion, filled while it is left, the storage place and how long it keeps in words, and an Eat one button. Under two days the card says Eat soon, at zero Eat today or throw out. */
const BatchPrepCard = React.forwardRef<HTMLElement, BatchPrepCardProps>(({ dish, portions, left, storage, daysLeft, cooked, onEat, className, ...props }, ref) => {
  const warn = left > 0 && daysLeft <= 1, gone = left === 0;
  return (
    <article ref={ref} aria-label={`${dish}, ${left} of ${portions} portions left`} className={cn("w-full max-w-sm rounded-md border bg-card p-3", warn ? "border-2 border-foreground" : "border-border", className)} {...props}>
      <div className="flex items-baseline gap-2"><h3 className="min-w-0 flex-1 truncate text-sm font-semibold text-foreground">{dish}</h3><span className="rounded-md border border-border px-1.5 text-xs text-foreground">{storage}</span></div>
      {cooked && <p className="text-xs text-muted-foreground">{cooked}</p>}
      <div role="img" aria-label={`${left} of ${portions} portions left`} className="mt-2 flex flex-wrap gap-1.5">{Array.from({ length: portions }, (_, i) => <span key={i} className={cn("flex h-7 w-9 items-center justify-center rounded-[4px] border-2 border-foreground", i < left ? "bg-foreground" : "border-dashed bg-card")}>{i >= left && <svg viewBox="0 0 20 20" aria-hidden className="h-3 w-3 text-foreground" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}</span>)}</div>
      <p className="mt-2 text-sm text-foreground"><span className="font-semibold tabular-nums">{left} of {portions}</span> left. {gone ? "All eaten." : warn ? <span className="font-semibold">{daysLeft <= 0 ? "Eat today." : "Eat soon, 1 day left."}</span> : `Keeps ${daysLeft} more days.`}</p>
      {onEat && <button type="button" disabled={gone} onClick={onEat} className={cn("mt-2 min-h-10 w-full rounded-md border-2 border-foreground bg-foreground text-sm font-semibold text-background disabled:border-border disabled:bg-muted disabled:text-muted-foreground", focus)}>Eat one</button>}
    </article>
  );
});
BatchPrepCard.displayName = "BatchPrepCard";

export { BatchPrepCard };
