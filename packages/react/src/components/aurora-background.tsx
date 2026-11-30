import * as React from "react";
import { cn } from "../lib/utils";
import { tone, type GoatTone } from "../lib/gallery-utils";

export interface AuroraBackgroundProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Token tones for the three blobs. */
  tones?: [GoatTone, GoatTone, GoatTone];
  /** Blur radius in px. */
  blur?: number;
  /** Set false to freeze the drift. */
  animated?: boolean;
}

/** Soft drifting colour wash behind content. Decorative layer is aria-hidden. */
const AuroraBackground = React.forwardRef<HTMLDivElement, AuroraBackgroundProps>(
  ({ tones = ["primary", "accent", "success"], blur = 60, animated = true, className, children, ...props }, ref) => {
    const spots = [
      { l: "-10%", t: "-20%", d: 14 },
      { l: "45%", t: "-10%", d: 18 },
      { l: "20%", t: "40%", d: 22 },
    ];
    return (
      <div ref={ref} className={cn("relative isolate overflow-hidden bg-background", className)} {...props}>
        <div aria-hidden data-aurora className="pointer-events-none absolute inset-0 -z-10" style={{ filter: `blur(${blur}px)` }}>
          {spots.map((s, i) => (
            <span
              key={i}
              data-aurora-blob
              className="absolute h-[60%] w-[55%] rounded-full"
              style={{
                left: s.l,
                top: s.t,
                background: tone(tones[i], 0.5),
                animation: animated ? `goat-drift ${s.d}s ease-in-out ${i}s infinite alternate` : undefined,
              }}
            />
          ))}
        </div>
        {children}
      </div>
    );
  }
);
AuroraBackground.displayName = "AuroraBackground";
export { AuroraBackground };
