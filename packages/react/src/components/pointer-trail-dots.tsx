"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PointerTrailDotsProps extends React.HTMLAttributes<HTMLDivElement> {
  /** How many recent points stay visible. */
  maxDots?: number;
  /** Hint shown inside the area; empty string hides it. */
  hint?: string;
  children?: React.ReactNode;
}

interface Point {
  x: number;
  y: number;
  id: number;
}

/** Dots trail the pointer across the wrapped area. Works with touch drags; calm under reduced motion. */
const PointerTrailDots = React.forwardRef<HTMLDivElement, PointerTrailDotsProps>(
  ({ maxDots = 12, hint = "Sweep your pointer across this area", className, children, onPointerMove, ...props }, ref) => {
    const [pts, setPts] = React.useState<Point[]>([]);
    const idRef = React.useRef(0);
    const inner = React.useRef<HTMLDivElement | null>(null);
    const reduced =
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
      onPointerMove?.(e);
      if (reduced) return;
      const el = inner.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const id = ++idRef.current;
      setPts((p) => [...p.slice(-(maxDots - 1)), { x: e.clientX - r.left, y: e.clientY - r.top, id }]);
    };

    return (
      <div
        ref={(node) => {
          inner.current = node;
          if (typeof ref === "function") ref(node);
          else if (ref) ref.current = node;
        }}
        className={cn(
          "relative flex min-h-[180px] items-center justify-center overflow-hidden rounded-xl border border-border bg-card",
          className
        )}
        onPointerMove={handleMove}
        {...props}
      >
        {pts.map((p, i) => (
          <span
            key={p.id}
            aria-hidden="true"
            className="pointer-events-none absolute h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary"
            style={{ left: p.x, top: p.y, opacity: ((i + 1) / pts.length) * 0.8 }}
          />
        ))}
        {children ?? (hint ? <p className="text-sm text-muted-foreground">{hint}</p> : null)}
      </div>
    );
  }
);
PointerTrailDots.displayName = "PointerTrailDots";

export { PointerTrailDots };
