"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The sparkler send-off at the end of the night. */
export interface SendOffRowProps extends React.HTMLAttributes<HTMLDivElement> {
  time?: string;
  plan?: string;
  safety?: string;
}

export const SendOffRow = React.forwardRef<HTMLDivElement, SendOffRowProps>(
  function SendOffRow(
    {
      className,
      time = "eleven o'clock",
      plan = "sparklers on the front steps, then the last coach to town",
      safety = "buckets of sparklers by the door — arm's length, and mind the dresses",
      ...props
    },
    ref
  ) {
    const [joined, setJoined] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">The send-off</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            {time}
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          At {time}: {plan}.
        </p>
        <button
          type="button"
          aria-pressed={joined}
          onClick={() => setJoined((v) => !v)}
          className={cn(
            "mt-3 rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            joined ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {joined ? "You're in the line" : "Count me in"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {joined
            ? "Lovely: " + safety + "."
            : "The coach leaves ten minutes after the last spark goes out."}
        </p>
      </div>
    );
  }
);

export default SendOffRow;
