"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface NoiseGrainOverlayProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Grain strength, 0 to 1. */
  opacity?: number;
  /** Cover the viewport instead of the nearest positioned ancestor. */
  fixed?: boolean;
}

const NOISE_URI =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)'/%3E%3C/svg%3E\")";

/** Paper-grain overlay that keeps flat sections from feeling empty. Sits above content, ignores pointers. */
const NoiseGrainOverlay = React.forwardRef<HTMLDivElement, NoiseGrainOverlayProps>(
  ({ opacity = 0.35, fixed = false, className, style, ...props }, ref) => (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn("pointer-events-none inset-0 z-10 mix-blend-overlay", fixed ? "fixed" : "absolute", className)}
      style={{ backgroundImage: NOISE_URI, backgroundSize: "160px 160px", opacity, ...style }}
      {...props}
    />
  )
);
NoiseGrainOverlay.displayName = "NoiseGrainOverlay";

export { NoiseGrainOverlay };
