"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PhotoboothBackdropsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Backdrops in the order with whether each is loaded. */
  backdrops: PhotoboothBackdrop[];
}

export interface PhotoboothBackdrop {
  id: string;
  /** Backdrop as written. */
  label: string;
  /** True when the backdrop is loaded. */
  loaded: boolean;
}

/** A backdrops loaded row. A tall panel for each backdrop with its name, solid with a tick when loaded and an outline with the word waiting when not, and a line in words (Backdrops 3 of 4 loaded). States are props from the desk, nothing is advised. */
const PhotoboothBackdropsRow = React.forwardRef<HTMLDivElement, PhotoboothBackdropsRowProps>(({ backdrops, className, ...props }, ref) => {
  const n = backdrops.filter((b) => b.loaded).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-2">{backdrops.map((b) => (<li key={b.id} className={cn("flex h-16 w-16 flex-col items-center justify-between rounded-md border-2 border-foreground px-1 py-1.5 text-center text-xs font-bold", b.loaded ? "bg-foreground text-background" : "bg-card text-foreground")}><span>{b.label}</span><span className="flex items-center gap-1 font-semibold">{b.loaded ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}{b.loaded ? "loaded" : "waiting"}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{backdrops.length === 0 ? "Backdrops none ordered" : `Backdrops ${n} of ${backdrops.length} loaded`}</p>
    </div>
  );
});
PhotoboothBackdropsRow.displayName = "PhotoboothBackdropsRow";

export { PhotoboothBackdropsRow };
