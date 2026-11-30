import * as React from "react";
import { cn } from "../lib/utils";
import { tone, type GoatTone } from "../lib/gallery-utils";

export interface PulseRingsBackgroundProps extends React.HTMLAttributes<HTMLDivElement> {
  rings?: number;
  tone?: GoatTone;
  /** Seconds for one ring to expand. */
  period?: number;
  animated?: boolean;
}

/** Concentric rings that expand from the centre, like a sonar. */
const PulseRingsBackground = React.forwardRef<HTMLDivElement, PulseRingsBackgroundProps>(
  ({ rings = 4, tone: t = "primary", period = 6, animated = true, className, children, ...props }, ref) => (
    <div ref={ref} className={cn("relative isolate overflow-hidden bg-background", className)} {...props}>
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 grid place-items-center">
        {Array.from({ length: rings }, (_, i) => (
          <span
            key={i}
            data-ring
            className="absolute aspect-square w-[90%] rounded-full border"
            style={{
              borderColor: tone(t, 0.4),
              transform: animated ? undefined : `scale(${(i + 1) / rings})`,
              animation: animated ? `goat-sonar ${period}s ease-out ${(i * period) / rings}s infinite` : undefined,
            }}
          />
        ))}
      </div>
      {children}
    </div>
  )
);
PulseRingsBackground.displayName = "PulseRingsBackground";
export { PulseRingsBackground };
