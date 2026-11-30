"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SensitiveToothWatchRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  tooth?: number;
  triggers?: string[];
  since?: string;
  nextReview?: string;
}

/** Sensitive tooth watch row: monitored tooth, triggers and next review. */
export const SensitiveToothWatchRow = React.forwardRef<HTMLDivElement, SensitiveToothWatchRowProps>(function SensitiveToothWatchRow(
  {
    className,
    tooth = 24,
    triggers = ["Cold water", "Sweet"],
    since = "Noted 2 Oct",
    nextReview = "Hygiene visit, 14 Dec",
    ...props
  },
  ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2 last:border-0", className)} {...props}>
      <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-warning/10 text-xs font-bold tabular-nums text-warning">
        {tooth}
      </span>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">
          Watch <span className="font-normal text-muted-foreground">· {triggers.join(", ")}</span>
        </p>
        <p className="break-words text-xs text-muted-foreground">{since} · next review: {nextReview}</p>
      </div>
    </div>
  );
});
