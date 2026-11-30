import * as React from "react";
import { cn } from "../lib/utils";
import { tone, type GoatTone } from "../lib/gallery-utils";

export interface MeshGradientBackgroundProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Token tones, one radial spot each (2 to 5 work well). */
  tones?: GoatTone[];
  /** Spot opacity, 0 to 1. */
  intensity?: number;
}

const SPOTS = ["20% 20%", "80% 15%", "75% 80%", "15% 85%", "50% 50%"];

/** Static mesh made of overlapping radial colour spots. No animation, so it is cheap on every device. */
const MeshGradientBackground = React.forwardRef<HTMLDivElement, MeshGradientBackgroundProps>(
  ({ tones = ["primary", "accent", "success"], intensity = 0.35, className, children, ...props }, ref) => (
    <div ref={ref} className={cn("relative isolate overflow-hidden bg-background", className)} {...props}>
      <div
        aria-hidden
        data-mesh
        className="pointer-events-none absolute inset-0 -z-10"
        style={{ backgroundColor: tone(tones[0], intensity) }}
      />
      {children}
    </div>
  )
);
MeshGradientBackground.displayName = "MeshGradientBackground";
export { MeshGradientBackground };
