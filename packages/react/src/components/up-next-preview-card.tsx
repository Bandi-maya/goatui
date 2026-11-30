"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** What plays next, with play-now and skip actions. */
export interface UpNextPreviewCardProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onPlay" | "onSkip"> {
  currentTitle?: string;
  nextTitle?: string;
  nextShow?: string;
  nextMinutes?: number;
  onPlay?: () => void;
  onSkip?: () => void;
}

export const UpNextPreviewCard = React.forwardRef<HTMLDivElement, UpNextPreviewCardProps>(
  function UpNextPreviewCard(
    {
      className,
      currentTitle = "The 4 AM startup shift",
      nextTitle = "Hiring slow, firing fast",
      nextShow = "Builder's Diary",
      nextMinutes = 38,
      onPlay,
      onSkip,
      ...props
    },
    ref
  ) {
    const [skipped, setSkipped] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-[11px] text-muted-foreground">
          Now playing: <span className="text-foreground">{currentTitle}</span>
        </p>
        <div className="mt-2 border-t border-dashed border-border pt-2.5">
          {skipped ? (
            <p role="status" className="text-sm text-muted-foreground">
              Skipped. The next episode in your queue will play.
            </p>
          ) : (
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-12 w-12 shrink-0 rounded-md bg-gradient-to-br from-primary/30 to-success/30"
              />
              <div className="min-w-0 flex-1">
                <p className="text-[10px] uppercase tracking-[0.06em] text-muted-foreground">Up next</p>
                <p className="truncate text-sm font-medium text-foreground">{nextTitle}</p>
                <p className="text-xs text-muted-foreground tabular-nums">
                  {nextShow} · {nextMinutes} min
                </p>
              </div>
            </div>
          )}
        </div>
        {!skipped && (
          <div className="mt-3 flex gap-2">
            <button
              type="button"
              onClick={onPlay}
              className="flex-1 rounded-md border border-primary bg-primary px-3 py-2 text-xs font-medium text-primary-foreground"
            >
              Play now
            </button>
            <button
              type="button"
              onClick={() => {
                setSkipped(true);
                onSkip?.();
              }}
              className="rounded-md border border-border bg-transparent px-3 py-2 text-xs font-medium text-foreground"
            >
              Skip
            </button>
          </div>
        )}
      </div>
    );
  }
);

export default UpNextPreviewCard;
