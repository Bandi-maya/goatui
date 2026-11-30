"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FurnitureReturnsWindowRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Item name. */
  item: string;
  /** Return by date text. */
  by: string;
  /** Days left, negative when the window has closed. Supplied by the parent. */
  daysLeft: number;
  /** Days left at or under which it warns. Defaults to 7. */
  warnAt?: number;
  /** Conditions of the return, from the store. */
  conditions?: string[];
  /** Called when Start return is pressed. Shows while the window is open. */
  onStart?: () => void;
}

/** A returns window row. Item, the return by date, the state in words (12 days left, Last day, Window closed) with a frame from the success, warning and destructive tokens, the store's conditions and a Start return button while open. The day count is a prop, no clock is read. */
const FurnitureReturnsWindowRow = React.forwardRef<HTMLDivElement, FurnitureReturnsWindowRowProps>(({ item, by, daysLeft, warnAt = 7, conditions, onStart, className, ...props }, ref) => {
  const closed = daysLeft < 0;
  const warn = !closed && daysLeft <= warnAt;
  const word = closed ? "Window closed" : daysLeft === 0 ? "Last day" : `${daysLeft} ${daysLeft === 1 ? "day" : "days"} left`;
  return (
    <div ref={ref} className={cn("flex w-full max-w-md flex-wrap items-center gap-3 rounded-md border-2 bg-card p-3", closed ? "border-destructive" : warn ? "border-warning" : "border-success", className)} {...props}>
      <div className="min-w-[10rem] flex-1"><p className="break-words text-sm font-semibold text-foreground">{item}</p><p className="text-xs text-muted-foreground">Return by {by}</p><p role="status" className="text-xs font-semibold text-foreground">{word}</p>{conditions && conditions.length > 0 && <ul className="mt-0.5 list-inside list-disc text-xs text-muted-foreground">{conditions.map((c) => <li key={c}>{c}</li>)}</ul>}</div>
      {!closed && onStart && <button type="button" onClick={onStart} className="min-h-10 shrink-0 rounded-md border-2 border-primary px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">Start return</button>}
    </div>
  );
});
FurnitureReturnsWindowRow.displayName = "FurnitureReturnsWindowRow";

export { FurnitureReturnsWindowRow };
