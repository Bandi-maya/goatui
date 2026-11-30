"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface InkdeskRefRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Reference images added. */
  count: number;
  /** Image slots the studio gives. */
  slots: number;
}


/** A reference images row. One square per slot, solid with a tick when an image is added and dashed when empty, and a line in words (3 of 5 reference images, No reference images, 5 of 5 reference images, full). Counts are props from the booking, no image is shown or judged. */
const InkdeskRefRow = React.forwardRef<HTMLDivElement, InkdeskRefRowProps>(({ count, slots, className, ...props }, ref) => {
  const n = Math.min(Math.max(count, 0), slots);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex flex-wrap gap-2">{Array.from({ length: slots }, (_, i) => <span key={i} className={cn("flex h-10 w-10 items-center justify-center rounded-md border-2 text-foreground", i < n ? "border-foreground" : "border-dashed border-border")}>{i < n ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}</span>)}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{n === 0 ? "No reference images" : n >= slots ? `${slots} of ${slots} reference images, full` : `${n} of ${slots} reference images`}</p>
    </div>
  );
});
InkdeskRefRow.displayName = "InkdeskRefRow";

export { InkdeskRefRow };
