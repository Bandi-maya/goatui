"use client";
import * as React from "react";
import { cn } from "../lib/utils";
import { readToken, useCanvasLoop } from "../lib/use-canvas-loop";

export interface FieldDotsProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Grid spacing in px. */
  spacing?: number;
  /** Dot radius in px. */
  dotSize?: number;
  /** Pointer influence radius in px. */
  radius?: number;
  /** Token colour name, without the --goat- prefix. */
  colorToken?: string;
}

/** Dot grid that swells near the pointer. Reduced motion keeps the dots still. */
const FieldDots = React.forwardRef<HTMLDivElement, FieldDotsProps>(
  ({ spacing = 24, dotSize = 1.4, radius = 110, colorToken = "foreground", className, children, onPointerMove, onPointerLeave, ...props }, ref) => {
    const pointer = React.useRef<{ x: number; y: number } | null>(null);
    const canvas = useCanvasLoop(
      ({ ctx, width, height, canvas: el }) => {
        const base = readToken(el, colorToken, 0.28);
        const hot = readToken(el, "primary", 0.9);
        const p = pointer.current;
        for (let y = spacing / 2; y < height; y += spacing) {
          for (let x = spacing / 2; x < width; x += spacing) {
            const d = p ? Math.hypot(p.x - x, p.y - y) : Infinity;
            const k = d < radius ? 1 - d / radius : 0;
            ctx.fillStyle = k > 0.05 ? hot : base;
            ctx.beginPath();
            ctx.arc(x, y, dotSize + k * dotSize * 2.2, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      },
      [spacing, dotSize, radius, colorToken]
    );
    return (
      <div
        ref={ref}
        className={cn("relative isolate overflow-hidden bg-background", className)}
        onPointerMove={(e) => {
          onPointerMove?.(e);
          const r = e.currentTarget.getBoundingClientRect();
          pointer.current = { x: e.clientX - r.left, y: e.clientY - r.top };
        }}
        onPointerLeave={(e) => {
          onPointerLeave?.(e);
          pointer.current = null;
        }}
        {...props}
      >
        <canvas ref={canvas} aria-hidden className="pointer-events-none absolute inset-0 -z-10 h-full w-full" />
        {children}
      </div>
    );
  }
);
FieldDots.displayName = "FieldDots";
export { FieldDots };
