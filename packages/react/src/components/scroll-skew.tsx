"use client";

import * as React from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface ScrollSkewProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Largest skew in degrees. */
  maxSkew?: number;
  /** Higher values react more to scroll speed. */
  sensitivity?: number;
}

/** A scroll container whose content leans with the scroll speed, then settles. Give it a fixed height. */
const ScrollSkew = React.forwardRef<HTMLDivElement, ScrollSkewProps>(({ maxSkew = 6, sensitivity = 28, className, children, ...props }, ref) => {
  const area = React.useRef<HTMLDivElement>(null);
  const inner = React.useRef<HTMLDivElement>(null);
  React.useImperativeHandle(ref, () => area.current as HTMLDivElement);
  const reduce = useReducedMotion();
  React.useEffect(() => {
    const a = area.current;
    const el = inner.current;
    if (!a || !el || reduce) return;
    let last = a.scrollTop;
    let lastT = performance.now();
    let skew = 0;
    let raf = 0;
    const tick = () => {
      const now = performance.now();
      const dt = Math.max(16, now - lastT);
      const dy = a.scrollTop - last;
      last = a.scrollTop;
      lastT = now;
      const target = Math.max(-maxSkew, Math.min(maxSkew, (dy / dt) * sensitivity));
      skew += (target - skew) * 0.12;
      el.style.transform = Math.abs(skew) < 0.01 ? "" : `skewY(${skew.toFixed(2)}deg)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [maxSkew, sensitivity, reduce]);
  return (
    <div ref={area} className={cn("h-80 overflow-y-auto", className)} {...props}>
      <div ref={inner}>{children}</div>
    </div>
  );
});
ScrollSkew.displayName = "ScrollSkew";
export { ScrollSkew };
