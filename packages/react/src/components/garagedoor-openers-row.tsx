"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GaragedoorOpenersRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Opener models with their pull. */
  openers: GaragedoorOpener[];
}

export interface GaragedoorOpener {
  id: string;
  /** Model as written. */
  label: string;
  /** Rated force in newtons. */
  newtons: number;
}

/** An opener models row. One line for each model with a bar sized by its force and the newtons at the right, and a line in words (Openers 3, strongest 1000 N). Forces are props from the desk, nothing is advised. */
const GaragedoorOpenersRow = React.forwardRef<HTMLDivElement, GaragedoorOpenersRowProps>(({ openers, className, ...props }, ref) => {
  const top = Math.max(1, ...openers.map((o) => o.newtons));
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-col gap-1.5">{openers.map((o) => (<li key={o.id} className="flex items-center gap-2 text-xs font-bold tabular-nums text-foreground"><span className="w-16 shrink-0">{o.label}</span><span className="flex-1"><span className="block h-3 rounded-md border-2 border-foreground bg-foreground" style={{ width: `${(o.newtons / top) * 100}%` }} /></span><span className="shrink-0 whitespace-nowrap">{`${o.newtons} N`}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{openers.length === 0 ? "Openers none listed" : `Openers ${openers.length}, strongest ${top} N`}</p>
    </div>
  );
});
GaragedoorOpenersRow.displayName = "GaragedoorOpenersRow";

export { GaragedoorOpenersRow };
