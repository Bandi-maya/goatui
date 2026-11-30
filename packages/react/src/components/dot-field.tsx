"use client";

import * as React from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface DotFieldProps extends React.HTMLAttributes<HTMLDivElement> {
  columns?: number;
  rows?: number;
  /** Pointer influence radius in px. */
  radius?: number;
  /** Scale of a dot directly under the pointer. */
  maxScale?: number;
}

/** A grid of dots that swell near the pointer. Pure decoration, hidden from assistive tech. Children render on top. */
const DotField = React.forwardRef<HTMLDivElement, DotFieldProps>(({ columns = 14, rows = 6, radius = 120, maxScale = 2.6, className, children, onPointerMove, onPointerLeave, ...props }, ref) => {
  const reduce = useReducedMotion();
  const local = React.useRef<HTMLDivElement>(null);
  React.useImperativeHandle(ref, () => local.current as HTMLDivElement);
  const [pos, setPos] = React.useState<{ x: number; y: number; w: number; h: number } | null>(null);
  return (
    <div
      ref={local}
      onPointerMove={(e) => {
        onPointerMove?.(e);
        if (reduce || e.pointerType === "touch") return;
        const r = e.currentTarget.getBoundingClientRect();
        setPos({ x: e.clientX - r.left, y: e.clientY - r.top, w: r.width, h: r.height });
      }}
      onPointerLeave={(e) => {
        onPointerLeave?.(e);
        setPos(null);
      }}
      className={cn("relative min-h-40 overflow-hidden rounded-2xl border border-border bg-card text-card-foreground", className)}
      {...props}
    >
      <div aria-hidden className="absolute inset-0 grid place-items-center p-3" style={{ gridTemplateColumns: `repeat(${columns}, 1fr)`, gridTemplateRows: `repeat(${rows}, 1fr)` }}>
        {Array.from({ length: columns * rows }, (_, i) => {
          let s = 1;
          if (pos) {
            const dx = (((i % columns) + 0.5) / columns) * pos.w - pos.x;
            const dy = ((Math.floor(i / columns) + 0.5) / rows) * pos.h - pos.y;
            s = 1 + Math.max(0, 1 - Math.hypot(dx, dy) / radius) * (maxScale - 1);
          }
          return <span key={i} data-dot className="size-1 rounded-full bg-muted-foreground/40 transition-transform duration-100 ease-out" style={{ transform: `scale(${s})` }} />;
        })}
      </div>
      <div className="pointer-events-none relative grid h-full place-items-center">{children}</div>
    </div>
  );
});
DotField.displayName = "DotField";
export { DotField };
