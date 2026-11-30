"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Who is hosting the night and how they run it. */
export interface MicHostRowProps extends React.HTMLAttributes<HTMLDivElement> {
  host?: string;
  note?: string;
}

export const MicHostRow = React.forwardRef<HTMLDivElement, MicHostRowProps>(
  function MicHostRow(
    {
      className,
      host = "Marcus",
      note = "he learns every name, keeps the night kind, and never lets a slot run long",
      ...props
    },
    ref
  ) {
    const [said, setSaid] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">Your host</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            every Thursday
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          {host} runs the night: {note}.
        </p>
        <button
          type="button"
          aria-pressed={said}
          onClick={() => setSaid((v) => !v)}
          className={cn(
            "mt-3 rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            said ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {said ? "He'll look out for you" : "I'll say hi before my slot"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {said
            ? "Good. He introduces every act properly, so tell him how your name goes."
            : "He's by the mixing desk from half six, easy to spot."}
        </p>
      </div>
    );
  }
);

export default MicHostRow;
