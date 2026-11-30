"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Parked and set up: tell the regulars where you are. */
export interface ShareLocationPromptRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onPost"> {
  spotLabel?: string;
  channelLabel?: string;
  onPost?: () => void;
}

export const ShareLocationPromptRow = React.forwardRef<HTMLDivElement, ShareLocationPromptRowProps>(
  function ShareLocationPromptRow(
    {
      className,
      spotLabel = "Sample Square",
      channelLabel = "the truck's page",
      onPost,
      ...props
    },
    ref
  ) {
    const [posted, setPosted] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-sm font-medium text-foreground">Tell people you are here</p>
        <p className="mt-1 text-xs text-muted-foreground">
          One tap posts today's spot, {spotLabel}, to {channelLabel} with the hours.
        </p>
        <button
          type="button"
          onClick={() => {
            setPosted(true);
            onPost?.();
          }}
          disabled={posted}
          className="mt-3 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 active:scale-[0.97] motion-reduce:transition-none disabled:opacity-50"
        >
          {posted ? "Posted" : "Post today's spot"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {posted
            ? "Up with the hours and the menu photo from yesterday."
            : "Trucks that post by 11 get the lunch line."}
        </p>
      </div>
    );
  }
);

export default ShareLocationPromptRow;
