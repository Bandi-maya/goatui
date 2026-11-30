"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface MarqueeRowProps extends React.ComponentPropsWithoutRef<"div"> {
  items?: string[];
  /** Seconds per loop. Default 18. */
  speed?: number;
}

/** Infinite row of items; pauses under the pointer. */
const MarqueeRow = React.forwardRef<HTMLDivElement, MarqueeRowProps>(
  ({ items = ["Fast", "Accessible", "Responsive", "Themeable", "Typed", "Lightweight"], speed = 18, className, ...props }, ref) => {
    const row = [...items, ...items];
    return (
      <div
        ref={ref}
        aria-label={items.join(", ")}
        className={cn("group w-full overflow-hidden rounded-md border border-border bg-card py-3 shadow-sm", className)}
        {...props}
      >
        <div
          aria-hidden
          className="flex w-max gap-6 group-hover:[animation-play-state:paused] motion-safe:animate-[goat-marquee-scroll_var(--marquee-t,18s)_linear_infinite] motion-reduce:animate-none"
          style={{ ["--marquee-t" as string]: `${speed}s` }}
        >
          {row.map((it, i) => (
            <span key={i} className="shrink-0 rounded-full border border-border bg-muted px-3.5 py-1 text-xs font-medium text-foreground">
              {it}
            </span>
          ))}
        </div>
      </div>
    );
  }
);
MarqueeRow.displayName = "MarqueeRow";

export { MarqueeRow };
