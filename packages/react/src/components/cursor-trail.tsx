"use client";

import * as React from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface CursorTrailProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Number of dots kept in the trail. */
  length?: number;
  /** Dot diameter in px. */
  dotSize?: number;
}

interface Pt {
  x: number;
  y: number;
  id: number;
}

/** Dots follow the mouse pointer and fade along the path. Off for touch and reduced motion. */
const CursorTrail = React.forwardRef<HTMLDivElement, CursorTrailProps>(({ length = 12, dotSize = 10, className, children, onPointerMove, onPointerLeave, ...props }, ref) => {
  const reduce = useReducedMotion();
  const [pts, setPts] = React.useState<Pt[]>([]);
  const id = React.useRef(0);
  return (
    <div
      ref={ref}
      onPointerMove={(e) => {
        onPointerMove?.(e);
        if (reduce || e.pointerType === "touch") return;
        const r = e.currentTarget.getBoundingClientRect();
        const n = ++id.current;
        setPts((p) => [...p.slice(-(length - 1)), { x: e.clientX - r.left, y: e.clientY - r.top, id: n }]);
      }}
      onPointerLeave={(e) => {
        onPointerLeave?.(e);
        setPts([]);
      }}
      className={cn("relative overflow-hidden rounded-2xl border border-border bg-card text-card-foreground", className)}
      {...props}
    >
      {pts.map((p, i) => (
        <span
          key={p.id}
          data-trail-dot
          aria-hidden
          className="pointer-events-none absolute rounded-full bg-primary"
          style={{ left: p.x - dotSize / 2, top: p.y - dotSize / 2, width: dotSize, height: dotSize, opacity: (i + 1) / pts.length, transform: `scale(${0.4 + (0.6 * (i + 1)) / pts.length})` }}
        />
      ))}
      <div className="relative">{children}</div>
    </div>
  );
});
CursorTrail.displayName = "CursorTrail";
export { CursorTrail };
