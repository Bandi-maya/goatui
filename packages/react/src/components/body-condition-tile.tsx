"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BodyConditionTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  petName?: string;
  score?: number;
  guidance?: string;
}

/** Body condition tile: 1-9 body condition score with a marker on the scale. */
export const BodyConditionTile = React.forwardRef<HTMLDivElement, BodyConditionTileProps>(function BodyConditionTile(
  {
    className,
    petName = "Bruno",
    score = 6,
    guidance = "Slightly over ideal; trim treats and add one walk.",
    ...props
  },
  ref
) {
  const clamped = Math.min(9, Math.max(1, score));
  const tone = clamped < 4 ? "text-warning" : clamped > 5 ? "text-warning" : "text-success";
  const band = clamped < 4 ? "under ideal" : clamped > 5 ? "over ideal" : "ideal";
  return (
    <div ref={ref} className={cn("w-full max-w-sm rounded-lg border border-border bg-card p-3.5", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <p className="min-w-0 break-words text-sm font-medium text-foreground">Body condition · {petName}</p>
        <p className={cn("shrink-0 text-sm font-bold tabular-nums", tone)}>
          {clamped}/9 <span className="text-xs font-medium">({band})</span>
        </p>
      </div>
      <div className="mt-2 flex gap-1" role="img" aria-label={`Body condition score ${clamped} of 9, ${band}`}>
        {Array.from({ length: 9 }, (_, i) => (
          <span
            key={i}
            className={cn(
              "h-2 flex-1 rounded-full",
              i + 1 === clamped ? "bg-primary" : i + 1 >= 4 && i + 1 <= 5 ? "bg-success/30" : "bg-muted"
            )}
          />
        ))}
      </div>
      <div className="mt-1 flex justify-between text-[10px] tabular-nums text-muted-foreground" aria-hidden="true">
        <span>1 thin</span>
        <span>5 ideal</span>
        <span>9 heavy</span>
      </div>
      <p className="mt-2 break-words text-xs leading-relaxed text-muted-foreground">{guidance}</p>
    </div>
  );
});
