"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ScrollAreaProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "aria-label"> {
  /** Accessible name of the scroll region. Required, since the region takes keyboard focus. */
  label: string;
  orientation?: "vertical" | "horizontal" | "both";
  /** Max height (vertical or both). Number is px. */
  maxHeight?: number | string;
  /** Max width (horizontal or both). Number is px. */
  maxWidth?: number | string;
  /** Called once when the scroll reaches the end. */
  onReachEnd?: () => void;
}

/** Scrollable region with a thin native scrollbar. Focusable so keyboard users can scroll. */
export const ScrollArea = React.forwardRef<HTMLDivElement, ScrollAreaProps>(({ label, orientation = "vertical", maxHeight, maxWidth, onReachEnd, onScroll, className, style, ...props }, ref) => {
  const reached = React.useRef(false);
  return (
    <div
      ref={ref}
      role="region"
      aria-label={label}
      tabIndex={0}
      onScroll={(e) => {
        onScroll?.(e);
        const el = e.currentTarget;
        const end = orientation === "horizontal" ? el.scrollLeft + el.clientWidth >= el.scrollWidth - 1 : el.scrollTop + el.clientHeight >= el.scrollHeight - 1;
        if (end && !reached.current) { reached.current = true; onReachEnd?.(); }
        if (!end) reached.current = false;
      }}
      className={cn(
        "[scrollbar-width:thin] rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        orientation === "vertical" && "overflow-y-auto overflow-x-hidden",
        orientation === "horizontal" && "overflow-x-auto overflow-y-hidden",
        orientation === "both" && "overflow-auto",
        className
      )}
      style={{ maxHeight: orientation === "horizontal" ? undefined : maxHeight, maxWidth: orientation === "vertical" ? undefined : maxWidth, ...style }}
      {...props}
    />
  );
});
ScrollArea.displayName = "ScrollArea";
