"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ListenerRetentionDropRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  minuteMark?: string;
  stillListeningPct?: number;
  dropPct?: number;
  note?: string;
}

/** Listener retention drop row: share still listening at a minute mark and the drop since the last one. */
export const ListenerRetentionDropRow = React.forwardRef<HTMLDivElement, ListenerRetentionDropRowProps>(function ListenerRetentionDropRow(
  { className, minuteMark = "18:00", stillListeningPct = 61, dropPct = 14, note = "Sponsor read starts here", ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <span className="w-12 shrink-0 font-mono text-xs font-medium tabular-nums text-muted-foreground">{minuteMark}</span>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium tabular-nums text-foreground">{stillListeningPct}% still listening</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 text-xs font-semibold tabular-nums", dropPct >= 10 ? "text-destructive" : "text-muted-foreground")}>&minus;{dropPct} pts</span>
    </div>
  );
});
