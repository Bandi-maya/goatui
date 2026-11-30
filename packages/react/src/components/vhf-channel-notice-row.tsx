"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Which channel the harbour office actually listens to. */
export interface VhfChannelNoticeRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onAcknowledge"> {
  workingChannel?: string;
  noteLabel?: string;
  onAcknowledge?: () => void;
}

export const VhfChannelNoticeRow = React.forwardRef<HTMLDivElement, VhfChannelNoticeRowProps>(
  function VhfChannelNoticeRow(
    {
      className,
      workingChannel = "68",
      noteLabel = "Call on 68 for a berth; 16 is hailing and distress only",
      onAcknowledge,
      ...props
    },
    ref
  ) {
    const [acked, setAcked] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary/10 text-sm font-bold tabular-nums text-primary">
            {workingChannel}
          </span>
          <div className="min-w-0">
            <p className="text-sm font-medium text-foreground">Harbour VHF</p>
            <p className="mt-0.5 text-xs text-muted-foreground">{noteLabel}.</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            setAcked(true);
            onAcknowledge?.();
          }}
          disabled={acked}
          className="mt-3 rounded-md border border-border bg-transparent px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-muted active:scale-[0.97] motion-reduce:transition-none disabled:opacity-50"
        >
          {acked ? "Saved to the radio note" : "Got it"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {acked
            ? `Monitor ${workingChannel} while you are in the harbour.`
            : "Save it before you leave the dock."}
        </p>
      </div>
    );
  }
);

export default VhfChannelNoticeRow;
