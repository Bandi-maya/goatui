"use client";
import * as React from "react";
import { Hero, type HeroProps } from "./hero";

export interface RippleHeroProps extends HeroProps {
  /** Dot grid size. */
  cols?: number;
  rows?: number;
}

/** Hero over a dot grid that ripples outward from where you click or tap. Dots stay still under reduced motion. */
const RippleHero = React.forwardRef<HTMLElement, RippleHeroProps>(({ cols = 16, rows = 8, onPointerDown, ...props }, ref) => {
  const [o, setO] = React.useState({ x: 0.5, y: 0.5, n: 0 });
  return (
    <Hero
      ref={ref}
      onPointerDown={(e) => {
        onPointerDown?.(e as React.PointerEvent<HTMLElement>);
        const r = e.currentTarget.getBoundingClientRect();
        setO((p) => ({ x: (e.clientX - r.left) / (r.width || 1), y: (e.clientY - r.top) / (r.height || 1), n: p.n + 1 }));
      }}
      background={
        <div className="absolute inset-0 grid place-items-center">
          <div data-ripple-grid key={o.n} className="grid h-full w-full" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)`, gridTemplateRows: `repeat(${rows}, 1fr)` }}>
            {Array.from({ length: cols * rows }, (_, i) => {
              const cx = ((i % cols) + 0.5) / cols;
              const cy = (Math.floor(i / cols) + 0.5) / rows;
              const d = Math.hypot(cx - o.x, (cy - o.y) * 0.6);
              return (
                <span key={i} className="grid place-items-center">
                  <span
                    data-ripple-dot
                    data-goat-anim
                    className="size-1 rounded-full bg-primary/40"
                    style={o.n ? { animation: `goat-ripple-dot 0.9s ease-out ${(d * 900).toFixed(0)}ms 1 both` } : undefined}
                  />
                </span>
              );
            })}
          </div>
        </div>
      }
      {...props}
    />
  );
});
RippleHero.displayName = "RippleHero";
export { RippleHero };
