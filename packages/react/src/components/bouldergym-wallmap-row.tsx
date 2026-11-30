"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BouldergymWallmapRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Wall sections in order with their state. */
  sections: BouldergymBlock[];
}

export interface BouldergymBlock {
  id: string;
  /** Section as written. */
  label: string;
  /** State of the section. */
  state: "open" | "closed" | "resetting";
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A wall map row. Blocks side by side drawn like a wall, solid for open, an outline for closed and a heavy outline for resetting, each with its word, and a line in words (Wallmap 4 sections, 2 open, 1 closed, 1 resetting). States are props from the desk, nothing is advised. */
const BouldergymWallmapRow = React.forwardRef<HTMLDivElement, BouldergymWallmapRowProps>(({ sections, className, ...props }, ref) => {
  const c = (s: BouldergymBlock["state"]) => sections.filter((b) => b.state === s).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex gap-1">{sections.map((b) => (<li key={b.id} className={cn("flex h-16 flex-1 flex-col items-center justify-end rounded-t-md border-2 border-foreground pb-1 text-xs font-bold", b.state === "open" ? "bg-foreground text-background" : "bg-card text-foreground", b.state === "resetting" && "border-4")}><span>{b.label}</span><span className="px-0.5 text-[10px] font-semibold">{b.state}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{sections.length === 0 ? "Wallmap none listed" : `Wallmap ${plural(sections.length, "section")}, ${c("open")} open, ${c("closed")} closed, ${c("resetting")} resetting`}</p>
    </div>
  );
});
BouldergymWallmapRow.displayName = "BouldergymWallmapRow";

export { BouldergymWallmapRow };
