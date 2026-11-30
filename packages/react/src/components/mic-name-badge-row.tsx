"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Acts get a name badge at the door so the host says it right. */
export interface MicNameBadgeRowProps extends React.HTMLAttributes<HTMLDivElement> {
  note?: string;
  placeholder?: string;
}

export const MicNameBadgeRow = React.forwardRef<HTMLDivElement, MicNameBadgeRowProps>(
  function MicNameBadgeRow(
    {
      className,
      note = "write it how it sounds, not how it is spelt",
      placeholder = "e.g. Saoirse = SUR-shuh",
      ...props
    },
    ref
  ) {
    const [value, setValue] = React.useState("");
    const [saved, setSaved] = React.useState<string | null>(null);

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
          <p className="text-sm font-medium text-foreground">Name badge</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            at the door
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          Every act wears a badge, and {note}.
        </p>
        <div className="mt-3 flex items-center gap-2">
          <input
            aria-label="How to say your name"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder={placeholder}
            className="min-w-0 flex-1 rounded-md border border-border bg-muted px-2.5 py-1.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
          />
          <button
            type="button"
            onClick={() => {
              const v = value.trim();
              if (v) setSaved(v);
            }}
            className="shrink-0 rounded-md bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary transition-colors hover:bg-primary/15 active:scale-[0.97] motion-reduce:transition-none"
          >
            Note it down
          </button>
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {saved === null
            ? "The host would rather ask twice than say it wrong once."
            : '"' + saved + '" is on the badge list. He will get it right.'}
        </p>
      </div>
    );
  }
);

export default MicNameBadgeRow;
