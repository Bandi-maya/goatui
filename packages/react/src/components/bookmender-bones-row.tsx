"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BookmenderBonesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Bone folders out. */
  out: number;
  /** Bone folders owned. */
  bones: number;
}


/** A bone folders row. A long blunt blade for each folder, solid for one out in use and an outline for one in the drawer, and a line in words (Bones 2 of 5 out). Counts are props from the bench, display only, nothing is advised. */
const BookmenderBonesRow = React.forwardRef<HTMLDivElement, BookmenderBonesRowProps>(({ out, bones, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap justify-around gap-2 text-foreground">{Array.from({ length: Math.min(bones, 10) }, (_, i) => (<li key={i}><svg aria-hidden viewBox="0 0 12 32" className="h-8 w-3" fill={i < out ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round"><path d="M3 2h6v20l-3 8-3-8z" /></svg></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Bones ${out} of ${bones} out`}</p>
    </div>
  );
});
BookmenderBonesRow.displayName = "BookmenderBonesRow";

export { BookmenderBonesRow };
