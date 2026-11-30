"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Choose the playlist vibe for your sessions. */
export interface SessionMusicPrefRowProps extends React.HTMLAttributes<HTMLDivElement> {
  vibes?: string[];
  note?: string;
}

const DEFAULT_VIBES = ["Upbeat pop", "Classic rock", "Lo-fi focus", "Silence, please"];

export const SessionMusicPrefRow = React.forwardRef<HTMLDivElement, SessionMusicPrefRowProps>(
  function SessionMusicPrefRow(
    {
      className,
      vibes = DEFAULT_VIBES,
      note = "Your trainer queues it up before you arrive.",
      ...props
    },
    ref
  ) {
    const [picked, setPicked] = React.useState<string | null>(null);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-sm font-medium text-foreground">Session soundtrack</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {vibes.map((vibe) => (
            <button
              key={vibe}
              type="button"
              aria-pressed={picked === vibe}
              onClick={() => setPicked(vibe)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
                picked === vibe ? "bg-primary text-primary-foreground" : "bg-muted text-foreground hover:bg-muted/70"
              )}
            >
              {vibe}
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {picked ? `${picked} it is. ${note}` : `Pick once, change any time. ${note}`}
        </p>
      </div>
    );
  }
);

export default SessionMusicPrefRow;
