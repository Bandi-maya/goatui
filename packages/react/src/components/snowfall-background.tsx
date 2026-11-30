import * as React from "react";
import { cn } from "../lib/utils";
import { seeded } from "../lib/gallery-utils";

export interface SnowfallBackgroundProps extends React.HTMLAttributes<HTMLDivElement> {
  count?: number;
  seed?: number;
  /** Fastest fall time in seconds. */
  minDuration?: number;
  animated?: boolean;
}

/** Slow falling flakes. Flake size, position and speed come from a seeded generator. */
const SnowfallBackground = React.forwardRef<HTMLDivElement, SnowfallBackgroundProps>(
  ({ count = 40, seed = 5, minDuration = 8, animated = true, className, children, ...props }, ref) => {
    const flakes = React.useMemo(() => {
      const r = seeded(seed);
      return Array.from({ length: count }, () => ({ x: r() * 100, s: 2 + r() * 4, d: minDuration + r() * 10, delay: -r() * 12, o: 0.3 + r() * 0.5 }));
    }, [count, seed, minDuration]);
    return (
      <div ref={ref} className={cn("relative isolate overflow-hidden bg-background", className)} {...props}>
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          {flakes.map((f, i) => (
            <span
              key={i}
              data-flake
              data-goat-anim
              className="absolute -top-2 rounded-full bg-foreground"
              style={{
                left: `${f.x}%`,
                width: f.s,
                height: f.s,
                opacity: f.o,
                animation: animated ? `goat-fall ${f.d}s linear ${f.delay}s infinite` : undefined,
                top: animated ? undefined : `${(f.x * 7) % 100}%`,
              }}
            />
          ))}
        </div>
        {children}
      </div>
    );
  }
);
SnowfallBackground.displayName = "SnowfallBackground";
export { SnowfallBackground };
