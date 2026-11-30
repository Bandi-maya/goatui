"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface EdgeFadeScrollProps extends React.HTMLAttributes<HTMLDivElement> {
  axis?: "x" | "y";
  /** Accessible name. Required: the box is a focusable region so keyboard users can scroll it. */
  label: string;
  /** Fade size in px. Default 24. */
  fadeSize?: number;
}

/** Scroll box with soft fades on the edges that have more content. The fades appear and disappear as you scroll and when the size changes. The box is a labelled region with tabIndex 0 so the keyboard can scroll it. Fades are decorative and fade to the page background. */
export function EdgeFadeScroll({ axis = "y", label, fadeSize = 24, className, children, ...props }: EdgeFadeScrollProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [edge, setEdge] = React.useState({ start: false, end: false });
  const measure = React.useCallback(() => {
    const el = ref.current; if (!el) return;
    const pos = axis === "x" ? el.scrollLeft : el.scrollTop;
    const size = axis === "x" ? el.clientWidth : el.clientHeight;
    const total = axis === "x" ? el.scrollWidth : el.scrollHeight;
    const next = { start: pos > 1, end: pos + size < total - 1 };
    setEdge((cur) => (cur.start === next.start && cur.end === next.end ? cur : next));
  }, [axis]);
  React.useEffect(() => {
    measure();
    const el = ref.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [measure]);
  const dir = axis === "x" ? "to right" : "to bottom";
  const rdir = axis === "x" ? "to left" : "to top";
  const fade = (side: "start" | "end") => (
    <span aria-hidden data-fade={side} className={cn("pointer-events-none absolute z-10 transition-opacity motion-reduce:transition-none", axis === "x" ? "inset-y-0" : "inset-x-0", side === "start" ? (axis === "x" ? "left-0" : "top-0") : axis === "x" ? "right-0" : "bottom-0", edge[side] ? "opacity-100" : "opacity-0")} style={{ [axis === "x" ? "width" : "height"]: fadeSize, backgroundImage: `linear-gradient(${side === "start" ? dir : rdir}, var(--background, #000), transparent)` }} />
  );
  return (
    <div className={cn("relative", className)} {...props}>
      <div ref={ref} role="region" aria-label={label} tabIndex={0} onScroll={measure} className={cn("size-full focus-visible:outline-2 focus-visible:outline-ring", axis === "x" ? "overflow-x-auto overflow-y-hidden" : "overflow-y-auto overflow-x-hidden")}>{children}</div>
      {fade("start")}
      {fade("end")}
    </div>
  );
}
