import * as React from "react";
import { cn } from "../lib/utils";
import { seeded, tone, type GoatTone } from "../lib/gallery-utils";

export interface BeamsBackgroundProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Number of beams. */
  count?: number;
  tone?: GoatTone;
  /** Seed for beam placement; same seed renders the same beams. */
  seed?: number;
  animated?: boolean;
}

/** Vertical light beams that sweep down the surface. */
const BeamsBackground = React.forwardRef<HTMLDivElement, BeamsBackgroundProps>(
  ({ count = 9, tone: t = "primary", seed = 7, animated = true, className, children, ...props }, ref) => {
    const beams = React.useMemo(() => {
      const r = seeded(seed);
      return Array.from({ length: count }, () => ({ left: r() * 100, delay: r() * 6, dur: 4 + r() * 5, h: 30 + r() * 40 }));
    }, [count, seed]);
    return (
      <div ref={ref} className={cn("relative isolate overflow-hidden bg-background", className)} {...props}>
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          {beams.map((b, i) => (
            <span
              key={i}
              data-beam
              className="absolute top-0 w-px"
              style={{
                left: `${b.left}%`,
                height: `${b.h}%`,
                background: `${tone(t, 0.8)}`,
                animation: animated ? `goat-beam ${b.dur}s linear ${b.delay}s infinite` : undefined,
              }}
            />
          ))}
        </div>
        {children}
      </div>
    );
  }
);
BeamsBackground.displayName = "BeamsBackground";
export { BeamsBackground };
