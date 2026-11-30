"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface ProsConsNoteRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  listing?: string;
  pros?: string[];
  cons?: string[];
}

/** Pros and cons note row: side-by-side positives and negatives for one apartment. */
export const ProsConsNoteRow = React.forwardRef<HTMLDivElement, ProsConsNoteRowProps>(function ProsConsNoteRow(
  {
    className,
    listing = "14B, Lakeview Residency",
    pros = ["South-facing balcony", "Metro 6 min walk", "Landlord allows pets"],
    cons = ["No covered parking", "Road noise at night"],
    ...props
  },
  ref
) {
  return (
    <div ref={ref} className={cn("w-full rounded-lg border border-border bg-card p-3", className)} {...props}>
      <p className="break-words text-sm font-medium text-foreground">{listing}</p>
      <div className="mt-1.5 grid grid-cols-2 gap-3 text-xs">
        <ul className="m-0 list-none space-y-1 p-0">
          {pros.map((p) => (
            <li key={p} className="break-words text-foreground"><span className="mr-1 font-semibold text-success">+</span>{p}</li>
          ))}
        </ul>
        <ul className="m-0 list-none space-y-1 p-0">
          {cons.map((c) => (
            <li key={c} className="break-words text-foreground"><span className="mr-1 font-semibold text-destructive">&minus;</span>{c}</li>
          ))}
        </ul>
      </div>
    </div>
  );
});
