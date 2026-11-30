"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PawnbrokerMarksRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Items with the state of their hallmark check. */
  items: PawnbrokerMark[];
}

export interface PawnbrokerMark {
  id: string;
  /** Item as written. */
  label: string;
  /** State of the hallmark check. */
  state: "checked" | "unmarked" | "unreadable";
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A hallmarks row. A round stamp for each item, a tick for checked, an empty ring for unmarked and a question mark for unreadable, each with its word, and a line in words (Marks 5 items, 3 checked, 1 unmarked, 1 unreadable). States are props from the desk, nothing is advised. */
const PawnbrokerMarksRow = React.forwardRef<HTMLDivElement, PawnbrokerMarksRowProps>(({ items, className, ...props }, ref) => {
  const c = (s: PawnbrokerMark["state"]) => items.filter((i) => i.state === s).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-3">{items.map((i) => (<li key={i.id} className="flex flex-col items-center gap-0.5 text-xs font-bold text-foreground"><span className={cn("flex h-9 w-9 items-center justify-center rounded-full border-2 border-foreground text-sm", i.state === "checked" ? "bg-foreground text-background" : "bg-card")}>{i.state === "checked" ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : i.state === "unreadable" ? "?" : null}</span><span>{i.label}</span><span className="font-semibold">{i.state}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{items.length === 0 ? "Marks none listed" : `Marks ${plural(items.length, "item")}, ${c("checked")} checked, ${c("unmarked")} unmarked, ${c("unreadable")} unreadable`}</p>
    </div>
  );
});
PawnbrokerMarksRow.displayName = "PawnbrokerMarksRow";

export { PawnbrokerMarksRow };
