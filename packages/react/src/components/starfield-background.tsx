import * as React from "react";
import { cn } from "../lib/utils";
import { seeded } from "../lib/gallery-utils";

export interface StarfieldBackgroundProps extends React.HTMLAttributes<HTMLDivElement> {
  count?: number;
  seed?: number;
  /** Twinkle the stars. */
  twinkle?: boolean;
}

/** Scattered stars. Positions come from a seeded generator, so output is stable across renders. */
const StarfieldBackground = React.forwardRef<HTMLDivElement, StarfieldBackgroundProps>(
  ({ count = 80, seed = 11, twinkle = true, className, children, ...props }, ref) => {
    const stars = React.useMemo(() => {
      const r = seeded(seed);
      return Array.from({ length: count }, () => ({ x: r() * 100, y: r() * 100, s: 1 + r() * 2, d: r() * 4, o: 0.3 + r() * 0.6 }));
    }, [count, seed]);
    return (
      <div ref={ref} className={cn("relative isolate overflow-hidden bg-background", className)} {...props}>
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          {stars.map((s, i) => (
            <span
              key={i}
              data-star
              className="absolute rounded-full bg-foreground"
              style={{
                left: `${s.x}%`,
                top: `${s.y}%`,
                width: s.s,
                height: s.s,
                opacity: s.o,
                animation: twinkle ? `goat-twinkle 3s ease-in-out ${s.d}s infinite alternate` : undefined,
              }}
            />
          ))}
        </div>
        {children}
      </div>
    );
  }
);
StarfieldBackground.displayName = "StarfieldBackground";
export { StarfieldBackground };
