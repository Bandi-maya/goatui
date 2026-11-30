"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GridDotBackgroundProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Line grid or even dot field. */
  variant?: "lines" | "dots";
  /** Cell size in px. */
  cellSize?: number;
  /** Fade the pattern toward the edges with a radial mask. */
  fade?: boolean;
}

/** A hairline grid or dot field that fills its parent (make it relative). Pure CSS, token colors. */
const GridDotBackground = React.forwardRef<HTMLDivElement, GridDotBackgroundProps>(
  ({ variant = "lines", cellSize = 44, fade = true, className, style, ...props }, ref) => {
    const px = `${cellSize}px ${cellSize}px`;
    const backgroundImage =
      variant === "lines"
        ? "linear-gradient(to right, hsl(var(--foreground) / 0.08) 1px, transparent 1px), linear-gradient(to bottom, hsl(var(--foreground) / 0.08) 1px, transparent 1px)"
        : "radial-gradient(hsl(var(--foreground) / 0.18) 1.2px, transparent 1.2px)";
    const mask = fade
      ? variant === "lines"
        ? "radial-gradient(ellipse 70% 70% at 50% 45%, transparent 30%, black 75%)"
        : "radial-gradient(ellipse 65% 65% at 50% 50%, black 35%, transparent 80%)"
      : undefined;
    return (
      <div
        ref={ref}
        aria-hidden="true"
        className={cn("pointer-events-none absolute inset-0", className)}
        style={{
          backgroundImage,
          backgroundSize: px,
          WebkitMaskImage: mask,
          maskImage: mask,
          ...style,
        }}
        {...props}
      />
    );
  }
);
GridDotBackground.displayName = "GridDotBackground";

export { GridDotBackground };
