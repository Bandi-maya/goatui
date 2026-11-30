"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface StickySectionHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Distance from the top of the scroll box where it sticks, px. Default 0. */
  offset?: number;
  /** Scroll container to watch. Default the viewport. */
  root?: Element | null;
  /** Called when it starts or stops being stuck. */
  onStuckChange?: (stuck: boolean) => void;
}

/** Section header that sticks to the top and gets a shadow and border only while stuck. A zero-height sentinel above it is watched with IntersectionObserver, so there is no scroll listener. data-stuck is set while stuck. Without IntersectionObserver it stays flat. */
export function StickySectionHeader({ offset = 0, root = null, onStuckChange, className, style, children, ...props }: StickySectionHeaderProps) {
  const sentinel = React.useRef<HTMLDivElement>(null);
  const [stuck, setStuck] = React.useState(false);
  const cb = React.useRef(onStuckChange); cb.current = onStuckChange;
  React.useEffect(() => {
    const el = sentinel.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => {
      const next = !e.isIntersecting && e.boundingClientRect.top < (e.rootBounds?.top ?? 0) + offset;
      setStuck((cur) => { if (cur !== next) cb.current?.(next); return next; });
    }, { root, rootMargin: `-${offset}px 0px 0px 0px`, threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, [offset, root]);
  return (
    <>
      <div ref={sentinel} aria-hidden className="pointer-events-none h-0" />
      <div data-stuck={stuck || undefined} className={cn("sticky z-10 border-b border-transparent bg-background px-4 py-2 transition-shadow motion-reduce:transition-none", stuck && "border-border shadow-md", className)} style={{ top: offset, ...style }} {...props}>{children}</div>
    </>
  );
}
