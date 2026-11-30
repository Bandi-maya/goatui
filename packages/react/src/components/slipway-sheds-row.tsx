"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SlipwayShedsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Shed bays and their state. */
  sheds: SlipwayShed[];
}

export interface SlipwayShed {
  id: string;
  /** Bay as written. */
  label: string;
  /** State of the bay. */
  state: "used" | "free" | "closed";
}

/** A shed bays row. A bay cell for each shed, solid when used, dashed when free and crossed when closed, with the label, and a line in words (Sheds 3 used, 2 free, 1 closed). States are props from the desk, nothing is advised. */
const SlipwayShedsRow = React.forwardRef<HTMLDivElement, SlipwayShedsRowProps>(({ sheds, className, ...props }, ref) => {
  const c = (k: SlipwayShed["state"]) => sheds.filter((s) => s.state === k).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-1.5">{sheds.map((s) => (<li key={s.id} className={cn("flex h-9 w-12 flex-col items-center justify-center rounded-md border-2 border-foreground text-xs font-bold", s.state === "used" ? "bg-foreground text-card" : s.state === "free" ? "border-dashed text-foreground" : "text-foreground")}>{s.state === "closed" ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : null}<span>{s.label}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Sheds ${c("used")} used, ${c("free")} free, ${c("closed")} closed`}</p>
    </div>
  );
});
SlipwayShedsRow.displayName = "SlipwayShedsRow";

export { SlipwayShedsRow };
