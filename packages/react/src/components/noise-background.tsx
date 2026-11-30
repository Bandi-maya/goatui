import * as React from "react";
import { cn } from "../lib/utils";

export interface NoiseBackgroundProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Grain opacity, 0 to 1. */
  opacity?: number;
  /** Noise base frequency. Higher is finer. */
  frequency?: number;
}

const svg = (f: number) =>
  `url("data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='${f}' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0.5 0 0 0 0 0.5 0 0 0 0 0.5 0 0 0 1 0'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>`
  )}")`;

/** Film-grain texture over the surface. */
const NoiseBackground = React.forwardRef<HTMLDivElement, NoiseBackgroundProps>(({ opacity = 0.18, frequency = 0.8, className, children, ...props }, ref) => (
  <div ref={ref} className={cn("relative isolate overflow-hidden bg-background", className)} {...props}>
    <div aria-hidden data-noise className="pointer-events-none absolute inset-0 -z-10" style={{ backgroundImage: svg(frequency), opacity }} />
    {children}
  </div>
));
NoiseBackground.displayName = "NoiseBackground";
export { NoiseBackground };
