import * as React from "react";
import { cn } from "../lib/utils";
import { tone, type GoatTone } from "../lib/gallery-utils";

export interface SunburstBackgroundProps extends React.HTMLAttributes<HTMLDivElement> {
  tone?: GoatTone;
  /** Number of rays. */
  rays?: number;
  /** Ray origin in percent. */
  origin?: { x: number; y: number };
  /** Rotate slowly. */
  animated?: boolean;
}

/** Rays fanning out from a point, built from one conic gradient. */
const SunburstBackground = React.forwardRef<HTMLDivElement, SunburstBackgroundProps>(
  ({ tone: t = "primary", rays = 16, origin = { x: 50, y: 100 }, animated = false, className, children, ...props }, ref) => {
    const step = 360 / Math.max(1, rays);
    return (
      <div ref={ref} className={cn("relative isolate overflow-hidden bg-background", className)} {...props}>
        <div
          aria-hidden
          data-sunburst
          data-goat-anim
          className="pointer-events-none absolute -inset-1/2 -z-10"
          style={{
            backgroundColor: `${tone(t, 0.18)}`,
            maskImage: "radial-gradient(circle at center, black 20%, transparent 70%)",
            WebkitMaskImage: "radial-gradient(circle at center, black 20%, transparent 70%)",
            animation: animated ? "goat-spin 80s linear infinite" : undefined,
          }}
        />
        {children}
      </div>
    );
  }
);
SunburstBackground.displayName = "SunburstBackground";
export { SunburstBackground };
