import * as React from "react";
import { cn } from "../lib/utils";
import { tone, type GoatTone } from "../lib/gallery-utils";

export interface WaveBackgroundProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Number of stacked wave layers. */
  layers?: number;
  tone?: GoatTone;
  animated?: boolean;
}

/** Layered sine waves along the bottom edge. */
const WaveBackground = React.forwardRef<HTMLDivElement, WaveBackgroundProps>(
  ({ layers = 3, tone: t = "primary", animated = true, className, children, ...props }, ref) => (
    <div ref={ref} className={cn("relative isolate overflow-hidden bg-background", className)} {...props}>
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-1/2">
        {Array.from({ length: layers }, (_, i) => (
          <svg
            key={i}
            data-wave
            viewBox="0 0 1200 100"
            preserveAspectRatio="none"
            className="absolute bottom-0 h-full w-[200%]"
            style={{
              opacity: 0.18 + i * 0.12,
              animation: animated ? `goat-wave ${12 + i * 5}s linear infinite${i % 2 ? " reverse" : ""}` : undefined,
            }}
          >
            <path
              d={`M0 ${50 - i * 6} Q 150 ${10 + i * 8} 300 ${50 - i * 6} T 600 ${50 - i * 6} T 900 ${50 - i * 6} T 1200 ${50 - i * 6} V100 H0 Z`}
              fill={tone(t, 1)}
            />
          </svg>
        ))}
      </div>
      {children}
    </div>
  )
);
WaveBackground.displayName = "WaveBackground";
export { WaveBackground };
