"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon, EyeIcon } from "../lib/icons";

/** Livestream access for mourners who cannot travel. */
export interface FuneralLivestreamAccessRowProps extends React.HTMLAttributes<HTMLDivElement> {
  serviceOf?: string;
  date?: string;
  opensAt?: string;
  guestsRegistered?: number;
}

export const FuneralLivestreamAccessRow = React.forwardRef<HTMLDivElement, FuneralLivestreamAccessRowProps>(
  function FuneralLivestreamAccessRow(
    {
      className,
      serviceOf = "Arthur Bell",
      date = "Friday 12 December, 11:00 AM",
      opensAt = "10:50 AM",
      guestsRegistered = 17,
      ...props
    },
    ref
  ) {
    const [copied, setCopied] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between gap-2">
          <p className="flex items-center gap-1.5 text-sm font-medium text-foreground">
            <EyeIcon className="h-4 w-4 text-primary" aria-hidden />
            Watching from home
          </p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium tabular-nums text-muted-foreground">
            {guestsRegistered} watching
          </span>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">
          The service for {serviceOf}, {date}.
        </p>
        <div className="mt-2 flex items-center justify-between gap-2 rounded-md bg-muted px-3 py-2">
          <span className="font-mono text-xs tabular-nums text-foreground">farewell.example/abell</span>
          <button
            type="button"
            onClick={() => setCopied(true)}
            className="flex items-center gap-1 rounded-md bg-card px-2 py-1 text-xs font-medium text-foreground transition-colors hover:bg-muted active:scale-[0.97] motion-reduce:transition-none"
          >
            {copied ? <CheckIcon className="h-3.5 w-3.5 text-success" aria-hidden /> : null}
            {copied ? "Copied" : "Copy link"}
          </button>
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {copied
            ? "Link copied. It opens ten minutes before the service and needs no password."
            : `The stream opens at ${opensAt}. A recording stays available for 28 days.`}
        </p>
      </div>
    );
  }
);

export default FuneralLivestreamAccessRow;
