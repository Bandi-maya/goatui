"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface NurserydeskSongsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Songs sung so far. */
  sung: number;
  /** Songs on the circle time list. */
  songs: number;
}


/** A circle time songs row. A note shape for each song up to twelve, solid when sung and dashed when still on the list, and a line in words (Songs 4 of 6 sung, 2 to go, or All 6 songs sung). Counts are props from the desk, nothing is advised. */
const NurserydeskSongsRow = React.forwardRef<HTMLDivElement, NurserydeskSongsRowProps>(({ sung, songs, className, ...props }, ref) => {
  const s = Math.min(sung, songs);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex flex-wrap items-end gap-1.5 text-foreground">{Array.from({ length: Math.min(songs, 12) }, (_, i) => (<svg key={i} viewBox="0 0 16 24" className="h-7 w-5" fill={i < s ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeDasharray={i < s ? undefined : "3 2"}><ellipse cx="5" cy="19" rx="4" ry="3" /><path d="M9 19V3l6 3" fill="none" /></svg>))}</div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{s >= songs ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}{s >= songs ? `All ${songs} songs sung` : `Songs ${s} of ${songs} sung, ${songs - s} to go`}</p>
    </div>
  );
});
NurserydeskSongsRow.displayName = "NurserydeskSongsRow";

export { NurserydeskSongsRow };
