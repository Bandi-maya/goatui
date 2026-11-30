"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FormationPitchTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  team?: string;
  formation?: string;
  /** Player counts per line from defense to attack, e.g. [4, 3, 3]. */
  lines?: number[];
}

/** Lineup formation pitch tile: pitch placeholder with formation dots per line. */
export const FormationPitchTile = React.forwardRef<HTMLDivElement, FormationPitchTileProps>(function FormationPitchTile(
  { className, team = "Northgate FC", formation = "4-3-3", lines = [4, 3, 3], ...props }, ref
) {
  const rows = [1, ...lines]; // keeper first
  return (
    <div ref={ref} className={cn("w-full max-w-[220px] rounded-xl border border-border bg-card p-3", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <p className="min-w-0 break-words text-xs font-semibold text-foreground">{team}</p>
        <p className="shrink-0 text-xs tabular-nums text-muted-foreground">{formation}</p>
      </div>
      <div
        className="mt-2 rounded-lg border border-success/30 bg-success/5 px-2 py-2"
        role="img"
        aria-label={`${team} lining up in a ${formation} formation`}
      >
        <div className="flex flex-col-reverse gap-2.5">
          {rows.map((count, line) => (
            <div key={line} className="flex items-center justify-around">
              {Array.from({ length: count }, (_, i) => (
                <span
                  key={i}
                  className={cn(
                    "size-2.5 rounded-full border",
                    line === 0 ? "border-warning bg-warning/30" : "border-success bg-success/40"
                  )}
                  aria-hidden="true"
                />
              ))}
            </div>
          ))}
        </div>
        <div className="mx-auto mt-2 h-3 w-1/2 rounded-t-md border border-b-0 border-success/30" aria-hidden="true" />
      </div>
      <p className="mt-1.5 break-words text-[10px] text-muted-foreground">Predicted lineup · confirmed 1h before kickoff</p>
    </div>
  );
});
