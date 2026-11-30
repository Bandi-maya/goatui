"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface LyricLine {
  id: string;
  text: string;
}

export interface LyricsSyncLinesProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  lines?: LyricLine[];
  /** Index of the line currently sung. */
  activeIndex?: number;
  onPickLine?: (index: number) => void;
}

/** Lyrics sync lines: synced lyrics with the active line highlighted. */
export const LyricsSyncLines = React.forwardRef<HTMLDivElement, LyricsSyncLinesProps>(function LyricsSyncLines(
  { className, lines = [], activeIndex = 0, onPickLine, ...props }, ref
) {
  return (
    <div ref={ref} role="list" aria-label="Lyrics" className={cn("w-full max-w-sm space-y-1", className)} {...props}>
      {lines.map((l, i) => {
        const body = (
          <p
            className={cn(
              "rounded-md px-2 py-1.5 text-sm transition-colors duration-300 ease-out motion-reduce:transition-none",
              i === activeIndex ? "font-semibold text-foreground" : i < activeIndex ? "text-muted-foreground/60" : "text-muted-foreground"
            )}
          >
            {l.text}
          </p>
        );
        return (
          <div key={l.id} role="listitem" aria-current={i === activeIndex ? "true" : undefined}>
            {onPickLine ? (
              <button type="button" onClick={() => onPickLine(i)} className="block w-full text-left">
                {body}
              </button>
            ) : (
              body
            )}
          </div>
        );
      })}
    </div>
  );
});
