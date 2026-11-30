"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TuckshopTokensRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Meal tokens used. */
  used: number;
  /** Meal tokens issued. */
  issued: number;
}


/** A meal tokens row. A ticket shape for each token up to twenty, solid when used and dashed when not, and a line in words (Tokens 18 of 25 used). Counts are props from the desk, nothing is advised. */
const TuckshopTokensRow = React.forwardRef<HTMLDivElement, TuckshopTokensRowProps>(({ used, issued, className, ...props }, ref) => {
  const u = Math.min(used, issued);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex flex-wrap gap-1.5 text-foreground">{Array.from({ length: Math.min(issued, 20) }, (_, i) => (<svg key={i} viewBox="0 0 36 24" className="h-7 w-10" fill={i < u ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" strokeDasharray={i < u ? undefined : "3 2.5"}><path d="M3 3h30v6a3 3 0 0 0 0 6v6H3v-6a3 3 0 0 0 0-6z" /></svg>))}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{u >= issued ? `Tokens all ${issued} used` : `Tokens ${u} of ${issued} used`}</p>
    </div>
  );
});
TuckshopTokensRow.displayName = "TuckshopTokensRow";

export { TuckshopTokensRow };
