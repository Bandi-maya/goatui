"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface MilestoneCelebrationCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onShare"> {
  headline?: string;
  detail?: string;
  statLine?: string;
  onShare?: () => void;
  onDismiss?: () => void;
}

const MilestoneCelebrationCard = React.forwardRef<HTMLDivElement, MilestoneCelebrationCardProps>(
  (
    {
      className,
      headline = "Your post passed 10,000 likes",
      detail = "The monsoon street series is your most-loved post this year.",
      statLine = "10,248 likes - 1,312 reposts - 96 comments",
      onShare,
      onDismiss,
      ...props
    },
    ref
  ) => {
    const [dismissed, setDismissed] = React.useState(false);
    if (dismissed) return null;
    return (
      <div
        ref={ref}
        className={cn(
          "w-full max-w-full rounded-md border border-primary/40 bg-card p-3 text-center sm:p-5",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <span aria-hidden className="text-2xl">✦</span>
        <h3 className="mt-1 font-serif text-lg text-foreground">{headline}</h3>
        <p className="mx-auto mt-1 max-w-xs text-xs text-muted-foreground">{detail}</p>
        <p className="mt-2 text-[11px] tabular-nums text-muted-foreground">{statLine}</p>
        <div className="mt-3 flex justify-center gap-2">
          <button
            type="button"
            onClick={onShare}
            className="rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            Share the milestone
          </button>
          <button
            type="button"
            onClick={() => {
              setDismissed(true);
              onDismiss?.();
            }}
            className="rounded-md border border-border px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-muted"
          >
            Not now
          </button>
        </div>
      </div>
    );
  }
);
MilestoneCelebrationCard.displayName = "MilestoneCelebrationCard";

export { MilestoneCelebrationCard };
