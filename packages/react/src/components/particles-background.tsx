"use client";
import * as React from "react";
import { cn } from "../lib/utils";
import { seeded } from "../lib/gallery-utils";
import { readToken, useCanvasLoop } from "../lib/use-canvas-loop";

export interface ParticlesBackgroundProps extends React.HTMLAttributes<HTMLDivElement> {
  count?: number;
  seed?: number;
  /** Draw lines between particles closer than this many px. 0 turns lines off. */
  linkDistance?: number;
  /** Drift speed in px per second. */
  speed?: number;
  /** Token colour name, without the --goat- prefix. */
  colorToken?: string;
}

/** Canvas of drifting particles joined by faint lines. Reduced motion draws one still frame. */
const ParticlesBackground = React.forwardRef<HTMLDivElement, ParticlesBackgroundProps>(
  ({ count = 50, seed = 21, linkDistance = 110, speed = 14, colorToken = "primary", className, children, ...props }, ref) => {
    const parts = React.useMemo(() => {
      const r = seeded(seed);
      return Array.from({ length: count }, () => ({ x: r(), y: r(), vx: (r() - 0.5) * 2, vy: (r() - 0.5) * 2, s: 1 + r() * 1.6 }));
    }, [count, seed]);
    const canvas = useCanvasLoop(
      ({ ctx, width, height, time, canvas: el }) => {
        const pos = parts.map((p) => ({
          x: (((p.x * width + p.vx * speed * time) % width) + width) % width,
          y: (((p.y * height + p.vy * speed * time) % height) + height) % height,
          s: p.s,
        }));
        if (linkDistance > 0) {
          for (let i = 0; i < pos.length; i++) {
            for (let j = i + 1; j < pos.length; j++) {
              const d = Math.hypot(pos[i].x - pos[j].x, pos[i].y - pos[j].y);
              if (d < linkDistance) {
                ctx.strokeStyle = readToken(el, colorToken, (1 - d / linkDistance) * 0.3);
                ctx.beginPath();
                ctx.moveTo(pos[i].x, pos[i].y);
                ctx.lineTo(pos[j].x, pos[j].y);
                ctx.stroke();
              }
            }
          }
        }
        ctx.fillStyle = readToken(el, colorToken, 0.8);
        for (const p of pos) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.s, 0, Math.PI * 2);
          ctx.fill();
        }
      },
      [parts, linkDistance, speed, colorToken]
    );
    return (
      <div ref={ref} className={cn("relative isolate overflow-hidden bg-background", className)} {...props}>
        <canvas ref={canvas} aria-hidden className="pointer-events-none absolute inset-0 -z-10 h-full w-full" />
        {children}
      </div>
    );
  }
);
ParticlesBackground.displayName = "ParticlesBackground";
export { ParticlesBackground };
