"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon, XIcon } from "../lib/icons";

/** Rapid cull session: keep or reject, with remaining count and freed space. */
export interface CullSessionCardProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onDone"> {
  totalPhotos?: number;
  freedMbSoFar?: number;
  onDone?: (kept: number, rejected: number) => void;
}

export const CullSessionCard = React.forwardRef<HTMLDivElement, CullSessionCardProps>(
  function CullSessionCard(
    { className, totalPhotos = 86, freedMbSoFar = 0, onDone, ...props },
    ref
  ) {
    const [kept, setKept] = React.useState(0);
    const [rejected, setRejected] = React.useState(0);
    const reviewed = kept + rejected;
    const remaining = totalPhotos - reviewed;
    const done = remaining === 0;

    const decide = (keep: boolean) => {
      if (done) return;
      if (keep) setKept((k) => k + 1);
      else setRejected((r) => r + 1);
      if (remaining === 1) onDone?.(kept + (keep ? 1 : 0), rejected + (keep ? 0 : 1));
    };

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-baseline justify-between gap-2">
          <h4 className="font-serif text-lg text-foreground">Cull session</h4>
          <span className="text-xs text-muted-foreground tabular-nums">{remaining} left</span>
        </div>
        <div
          className={cn(
            "mt-3 flex h-28 items-center justify-center rounded-md",
            done ? "bg-success/10" : "bg-gradient-to-br from-primary/20 to-warning/20"
          )}
        >
          {done ? (
            <span role="status" className="text-sm font-medium text-success">
              Done - kept {kept}, rejected {rejected}
            </span>
          ) : (
            <span aria-hidden="true" className="text-xs text-muted-foreground">Photo {reviewed + 1} of {totalPhotos}</span>
          )}
        </div>
        <div className="mt-3 flex items-center justify-between gap-2">
          <span className="text-xs text-muted-foreground tabular-nums">
            {freedMbSoFar + rejected * 4} MB freed so far
          </span>
          <span className="inline-flex gap-2">
            <button
              type="button"
              aria-label="Reject photo"
              disabled={done}
              onClick={() => decide(false)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-destructive/40 bg-transparent text-destructive disabled:opacity-40"
            >
              <XIcon className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Keep photo"
              disabled={done}
              onClick={() => decide(true)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-success/40 bg-transparent text-success disabled:opacity-40"
            >
              <CheckIcon className="h-4 w-4" />
            </button>
          </span>
        </div>
      </div>
    );
  }
);

export default CullSessionCard;
