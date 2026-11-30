"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DidYouMeanBannerProps {
  /** What was actually searched. */
  original?: string;
  /** The corrected suggestion. */
  suggestion?: string;
  onApply?: (suggestion: string) => void;
  onKeepOriginal?: () => void;
  className?: string;
}

const DidYouMeanBanner = React.forwardRef<HTMLDivElement, DidYouMeanBannerProps>(
  (
    { original = "dashbord", suggestion = "dashboard", onApply, onKeepOriginal, className },
    ref,
  ) => (
    <div
      ref={ref}
      role="note"
      className={cn("flex flex-wrap items-center gap-x-2 gap-y-1 rounded-lg bg-muted/50 px-3.5 py-2 text-xs", className)}
    >
      <span className="text-muted-foreground">Did you mean</span>
      <button
        type="button"
        onClick={() => onApply?.(suggestion)}
        className="font-semibold text-foreground underline decoration-dotted underline-offset-2 hover:opacity-80"
      >
        {suggestion}
      </button>
      <span className="text-muted-foreground">?</span>
      {onKeepOriginal ? (
        <button
          type="button"
          onClick={onKeepOriginal}
          className="ml-2 text-muted-foreground underline underline-offset-2 hover:text-foreground"
        >
          Keep "{original}"
        </button>
      ) : null}
    </div>
  ),
);
DidYouMeanBanner.displayName = "DidYouMeanBanner";
export { DidYouMeanBanner };
