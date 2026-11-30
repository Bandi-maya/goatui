import * as React from "react";
import { cn } from "../lib/utils";
import { tone, type GoatTone } from "../lib/gallery-utils";

export interface StripesBackgroundProps extends React.HTMLAttributes<HTMLDivElement> {
  tone?: GoatTone;
  /** Stripe angle in degrees. */
  angle?: number;
  /** Stripe width and gap in px. */
  width?: number;
  gap?: number;
  /** Stripe opacity, 0 to 1. */
  intensity?: number;
}

/** Repeating diagonal stripes. */
const StripesBackground = React.forwardRef<HTMLDivElement, StripesBackgroundProps>(
  ({ tone: t = "foreground", angle = 45, width = 2, gap = 14, intensity = 0.08, className, children, ...props }, ref) => (
    <div ref={ref} className={cn("relative isolate overflow-hidden bg-background", className)} {...props}>
      <div
        aria-hidden
        data-stripes
        className="pointer-events-none absolute inset-0 -z-10"
        style={{ backgroundImage: `repeating-linear-gradient(${angle}deg, ${tone(t, intensity)} 0 ${width}px, transparent ${width}px ${width + gap}px)` }}
      />
      {children}
    </div>
  )
);
StripesBackground.displayName = "StripesBackground";
export { StripesBackground };
