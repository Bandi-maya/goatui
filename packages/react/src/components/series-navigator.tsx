"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { IconChevronLeft, IconChevronRight } from "../lib/sections";

export interface SeriesPart {
  id: string;
  title: string;
  href?: string;
}

export interface SeriesNavigatorProps extends Omit<React.HTMLAttributes<HTMLElement>, "title" | "onSelect"> {
  "aria-label": string;
  /** e.g. "Design tokens deep dive". */
  series: string;
  parts: SeriesPart[];
  /** 0-based index of the current part. */
  current: number;
  onSelect?: (index: number) => void;
}

/** Series navigator: part x of y with prev/next chevrons and part dots. */
const SeriesNavigator = React.forwardRef<HTMLElement, SeriesNavigatorProps>(
  ({ className, "aria-label": ariaLabel, series, parts, current, onSelect, ...props }, ref) => {
    const idx = Math.max(0, Math.min(parts.length - 1, current));
    const part = parts[idx];
    const go = (i: number) => onSelect?.(Math.max(0, Math.min(parts.length - 1, i)));
    return (
      <nav ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
        <div className="mx-auto max-w-md px-4 py-8 sm:px-6">
          <div className="rounded-2xl border border-border bg-card p-4">
            <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">{series}</p>
            <p className="mt-1 text-sm tabular-nums text-muted-foreground">
              Part {idx + 1} of {parts.length}
            </p>
            {part &&
              (part.href ? (
                <a href={part.href} className="mt-0.5 block truncate text-base font-semibold text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                  {part.title}
                </a>
              ) : (
                <p className="mt-0.5 truncate text-base font-semibold text-foreground">{part.title}</p>
              ))}
            <div className="mt-3 flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous part"
                disabled={idx === 0}
                onClick={() => go(idx - 1)}
                className={cn(
                  "inline-flex min-h-11 flex-1 items-center justify-center rounded-xl border text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  idx === 0 ? "cursor-not-allowed border-border text-muted-foreground/50" : "border-border text-foreground hover:bg-muted"
                )}
              >
                <IconChevronLeft size={16} />
                <span className="ml-1">Prev</span>
              </button>
              <div className="flex shrink-0 items-center gap-1.5" aria-hidden>
                {parts.map((p, i) => (
                  <span key={p.id} className={cn("size-2 rounded-full", i === idx ? "bg-primary" : i < idx ? "bg-success" : "bg-muted")} />
                ))}
              </div>
              <button
                type="button"
                aria-label="Next part"
                disabled={idx >= parts.length - 1}
                onClick={() => go(idx + 1)}
                className={cn(
                  "inline-flex min-h-11 flex-1 items-center justify-center rounded-xl border text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  idx >= parts.length - 1
                    ? "cursor-not-allowed border-border text-muted-foreground/50"
                    : "border-primary bg-primary text-primary-foreground hover:opacity-90"
                )}
              >
                <span className="mr-1">Next</span>
                <IconChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </nav>
    );
  }
);
SeriesNavigator.displayName = "SeriesNavigator";

export { SeriesNavigator };
