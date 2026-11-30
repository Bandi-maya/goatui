"use client";
import * as React from "react";
import { cn } from "../lib/utils";
import { seeded } from "../lib/gallery-utils";
import { readToken, useCanvasLoop } from "../lib/use-canvas-loop";

export interface PointSphereProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Number of points on the sphere. */
  count?: number;
  /** Dot radius in px. */
  dotSize?: number;
  /** Seconds for one full turn. */
  period?: number;
  /** Token colour name, without the --goat- prefix. */
  colorToken?: string;
  /** Accessible description. The canvas is otherwise decorative. */
  label?: string;
  animated?: boolean;
}

/** Canvas sphere of points that turns slowly. Reduced motion draws one still frame. */
const PointSphere = React.forwardRef<HTMLDivElement, PointSphereProps>(
  ({ count = 400, dotSize = 1.6, period = 24, colorToken = "primary", label, animated = true, className, ...props }, ref) => {
    const pts = React.useMemo(() => {
      const r = seeded(9);
      // Fibonacci sphere with a little seeded jitter keeps points even without clumping.
      return Array.from({ length: count }, (_, i) => {
        const y = 1 - (i / Math.max(1, count - 1)) * 2;
        const rad = Math.sqrt(1 - y * y);
        const th = Math.PI * (3 - Math.sqrt(5)) * i + r() * 0.05;
        return { x: Math.cos(th) * rad, y, z: Math.sin(th) * rad };
      });
    }, [count]);
    const canvas = useCanvasLoop(
      ({ ctx, width, height, time, canvas: el }) => {
        const R = Math.min(width, height) * 0.42;
        const a = (time / period) * Math.PI * 2;
        const ca = Math.cos(a);
        const sa = Math.sin(a);
        for (const p of pts) {
          const x = p.x * ca + p.z * sa;
          const z = -p.x * sa + p.z * ca;
          const depth = (z + 1) / 2;
          ctx.fillStyle = readToken(el, colorToken, 0.25 + depth * 0.75);
          ctx.beginPath();
          ctx.arc(width / 2 + x * R, height / 2 + p.y * R, dotSize * (0.6 + depth * 0.8), 0, Math.PI * 2);
          ctx.fill();
        }
      },
      [pts, dotSize, period, colorToken],
      animated
    );
    return (
      <div ref={ref} className={cn("relative aspect-square w-64", className)} {...props}>
        <canvas ref={canvas} role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true} className="absolute inset-0 h-full w-full" />
      </div>
    );
  }
);
PointSphere.displayName = "PointSphere";
export { PointSphere };
