"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BookmenderTearsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Tears mended. */
  mended: number;
  /** Tears found. */
  found: number;
}


/** A tears row. A page with a torn edge for each tear found, solid for one mended and an outline for one open, and a line in words (Tears 5 of 8 mended). Counts are props from the bench, display only, nothing is advised. */
const BookmenderTearsRow = React.forwardRef<HTMLDivElement, BookmenderTearsRowProps>(({ mended, found, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-1.5">{Array.from({ length: Math.min(found, 20) }, (_, i) => (<li key={i} className="text-foreground"><svg aria-hidden viewBox="0 0 20 24" className="h-7 w-6" fill={i < mended ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round"><path d="M3 2h14v8l-3 2 3 2v8H3z" /></svg></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Tears ${mended} of ${found} mended`}</p>
    </div>
  );
});
BookmenderTearsRow.displayName = "BookmenderTearsRow";

export { BookmenderTearsRow };
