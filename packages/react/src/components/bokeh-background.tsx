import * as React from "react";
import { cn } from "../lib/utils";
import { seeded, tone, type GoatTone } from "../lib/gallery-utils";

export interface BokehBackgroundProps extends React.HTMLAttributes<HTMLDivElement> {
  count?: number;
  seed?: number;
  tones?: GoatTone[];
  animated?: boolean;
}

/** Soft out-of-focus discs that drift. Placement is seeded. */
const BokehBackground = React.forwardRef<HTMLDivElement, BokehBackgroundProps>(
  ({ count = 14, seed = 3, tones = ["primary", "accent"], animated = true, className, children, ...props }, ref) => {
    const discs = React.useMemo(() => {
      const r = seeded(seed);
      return Array.from({ length: count }, (_, i) => ({ x: r() * 100, y: r() * 100, s: 30 + r() * 90, d: 10 + r() * 14, t: tones[i % tones.length] ?? "primary" }));
    }, [count, seed, tones]);
    return (
      <div ref={ref} className={cn("relative isolate overflow-hidden bg-background", className)} {...props}>
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          {discs.map((d, i) => (
            <span
              key={i}
              data-bokeh
              data-goat-anim
              className="absolute rounded-full blur-md"
              style={{ left: `${d.x}%`, top: `${d.y}%`, width: d.s, height: d.s, background: tone(d.t, 0.22), animation: animated ? `goat-drift ${d.d}s ease-in-out ${-i}s infinite alternate` : undefined }}
            />
          ))}
        </div>
        {children}
      </div>
    );
  }
);
BokehBackground.displayName = "BokehBackground";
export { BokehBackground };
