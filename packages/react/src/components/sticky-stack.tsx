"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface StickyStackProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Distance from the top of the scroll area where the first card pins, in px. */
  top?: number;
  /** Extra offset for each following card, in px. */
  offset?: number;
  /** Space after each card so the next one has room to slide over it, in px. */
  gap?: number;
}

/** Each child pins to the top as you scroll and the next one slides over it, a little lower. Pure CSS sticky, no scroll listeners. */
const StickyStack = React.forwardRef<HTMLDivElement, StickyStackProps>(({ top = 12, offset = 14, gap = 120, className, children, ...props }, ref) => (
  <div ref={ref} className={cn("relative", className)} {...props}>
    {React.Children.toArray(children).map((c, i) => (
      <div key={i} data-stack-item className="sticky" style={{ top: top + i * offset, marginBottom: gap, zIndex: i + 1 }}>
        {c}
      </div>
    ))}
  </div>
));
StickyStack.displayName = "StickyStack";
export { StickyStack };
