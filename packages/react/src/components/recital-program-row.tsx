"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RecitalProgramRowProps extends React.HTMLAttributes<HTMLDivElement> {
  order?: number;
  piece?: string;
  performer?: string;
  duration?: string;
  current?: boolean;
}

/** Recital program row: running-order entry for a recital program. */
export const RecitalProgramRow = React.forwardRef<HTMLDivElement, RecitalProgramRowProps>(function RecitalProgramRow(
  { className, order = 4, piece = "Sonatina in C", performer = "Ella R.", duration = "3:20", current = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 rounded-lg px-3 py-2", current ? "bg-primary/5" : "hover:bg-muted", className)} {...props}>
      <span className={cn("w-6 shrink-0 text-center text-sm font-semibold tabular-nums", current ? "text-primary" : "text-muted-foreground")}>{order}</span>
      <div className="min-w-0 flex-1">
        <p className={cn("break-words text-sm", current ? "font-medium text-primary" : "text-foreground")}>{piece}</p>
        <p className="break-words text-xs text-muted-foreground">{performer}</p>
      </div>
      <span className="shrink-0 text-xs tabular-nums text-muted-foreground">{duration}</span>
      {current && <span className="shrink-0 rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-medium text-primary">Now on stage</span>}
    </div>
  );
});
