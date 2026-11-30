"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GaragedoorPanelsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Panels of the door from the top down. */
  panels: GaragedoorPanel[];
}

export interface GaragedoorPanel {
  id: string;
  /** True when the panel has glass. */
  glazed: boolean;
}

/** A door panels row. A stack with a section for each panel, a window shape and the word glazed on a glazed one and the word solid on the rest, and a line in words (Panels 4, 2 glazed, 2 solid). Panels are props from the desk, nothing is advised. */
const GaragedoorPanelsRow = React.forwardRef<HTMLDivElement, GaragedoorPanelsRowProps>(({ panels, className, ...props }, ref) => {
  const g = panels.filter((p) => p.glazed).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ol aria-hidden className="flex w-40 flex-col gap-1">{panels.map((p) => (<li key={p.id} className={cn("flex h-7 items-center justify-between rounded-md border-2 border-foreground px-2 text-xs font-bold", p.glazed ? "text-foreground" : "bg-foreground text-background")}><span>{p.glazed ? "glazed" : "solid"}</span>{p.glazed ? <span className="h-3 w-6 rounded-md border-2 border-foreground" /> : null}</li>))}</ol>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{panels.length === 0 ? "Panels none listed" : `Panels ${panels.length}, ${g} glazed, ${panels.length - g} solid`}</p>
    </div>
  );
});
GaragedoorPanelsRow.displayName = "GaragedoorPanelsRow";

export { GaragedoorPanelsRow };
