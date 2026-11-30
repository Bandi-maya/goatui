"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface VoicePartSectionTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  part?: string;
  present?: number;
  total?: number;
  leader?: string;
}

/** Voice part section tile: a section's turnout for the rehearsal and its section leader. */
export const VoicePartSectionTile = React.forwardRef<HTMLDivElement, VoicePartSectionTileProps>(function VoicePartSectionTile(
  { className, part = "Soprano", present = 9, total = 12, leader = "Section leader: Anita Fernandes", ...props }, ref
) {
  const pct = total > 0 ? Math.round((present / total) * 100) : 0;
  const tone = pct >= 80 ? "bg-success" : pct >= 60 ? "bg-warning" : "bg-destructive";
  return (
    <div ref={ref} className={cn("w-full rounded-lg border border-border bg-card p-4 text-card-foreground", className)} {...props}>
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-sm font-semibold text-foreground">{part}</p>
        <p className="text-sm font-semibold tabular-nums text-foreground">{present} of {total}</p>
      </div>
      <div role="img" aria-label={`${pct} percent present`} className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-muted">
        <div className={cn("h-full rounded-full transition-[width] duration-200 ease-out motion-reduce:transition-none", tone)} style={{ width: `${pct}%` }} />
      </div>
      <p className="mt-2 break-words text-xs text-muted-foreground">{leader}</p>
    </div>
  );
});
