"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon } from "../lib/icons";

const fmtTime = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

/** Share a timestamped clip: start/end with computed length and a copy-link action. */
export interface ClipShareCardProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onShare"> {
  episodeTitle?: string;
  show?: string;
  startSec?: number;
  endSec?: number;
  onShare?: () => void;
}

export const ClipShareCard = React.forwardRef<HTMLDivElement, ClipShareCardProps>(
  function ClipShareCard(
    {
      className,
      episodeTitle = "The 4 AM startup shift",
      show = "Builder's Diary",
      startSec = 754,
      endSec = 844,
      onShare,
      ...props
    },
    ref
  ) {
    const [copied, setCopied] = React.useState(false);
    const length = endSec - startSec;

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.06em] text-primary">
          Clip
        </span>
        <h4 className="mt-2 font-serif text-lg text-foreground">{episodeTitle}</h4>
        <p className="mt-0.5 text-xs text-muted-foreground">{show}</p>
        <div className="mt-3 flex items-center gap-2 rounded-md border border-border px-3 py-2 text-sm tabular-nums">
          <span className="text-foreground">{fmtTime(startSec)}</span>
          <span aria-hidden="true" className="h-1 flex-1 rounded-full bg-border">
            <span className="block h-full w-1/3 rounded-full bg-primary" />
          </span>
          <span className="text-foreground">{fmtTime(endSec)}</span>
          <span className="rounded-full bg-primary/10 px-1.5 py-0.5 text-[10px] text-primary">
            {length}s
          </span>
        </div>
        <button
          type="button"
          onClick={() => {
            setCopied(true);
            onShare?.();
          }}
          className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-md border border-primary bg-primary px-3 py-2 text-sm font-medium text-primary-foreground"
        >
          {copied ? (
            <>
              <CheckIcon className="h-3.5 w-3.5" aria-hidden="true" /> Clip link copied
            </>
          ) : (
            "Copy clip link"
          )}
        </button>
      </div>
    );
  }
);

export default ClipShareCard;
