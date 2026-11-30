import * as React from "react";
import { Hero, type HeroProps } from "./hero";

export interface OrbitItem {
  id: string;
  label: string;
  /** Optional icon or logo node. */
  icon?: React.ReactNode;
}

export interface OrbitHeroProps extends Omit<HeroProps, "footer"> {
  items: OrbitItem[];
  /** Orbit radius in px. */
  radius?: number;
  /** Seconds per revolution. */
  period?: number;
}

/** Hero with chips orbiting under the copy. Items stay upright; reduced motion freezes the ring. */
const OrbitHero = React.forwardRef<HTMLElement, OrbitHeroProps>(({ items, radius = 110, period = 40, ...props }, ref) => {
  const size = radius * 2 + 80;
  return (
    <Hero
      ref={ref}
      footer={
        <div className="relative mx-auto grid place-items-center" style={{ width: size, height: size }}>
          <ul data-orbit-ring data-goat-anim className="absolute inset-0" style={{ animation: `goat-spin ${period}s linear infinite` }}>
            {items.map((it, i) => {
              const a = (i / items.length) * Math.PI * 2 - Math.PI / 2;
              return (
                <li
                  key={it.id}
                  data-orbit-item
                  className="absolute left-1/2 top-1/2"
                  style={{ transform: `translate(-50%, -50%) translate(${Math.cos(a) * radius}px, ${Math.sin(a) * radius}px)` }}
                >
                  <span
                    data-goat-anim
                    className="flex items-center gap-1.5 whitespace-nowrap rounded-full border border-border bg-card px-3 py-1 text-xs text-card-foreground shadow-sm"
                    style={{ animation: `goat-spin ${period}s linear infinite reverse`, display: "inline-flex" }}
                  >
                    {it.icon ? <span aria-hidden>{it.icon}</span> : null}
                    {it.label}
                  </span>
                </li>
              );
            })}
          </ul>
          <span aria-hidden className="size-3 rounded-full bg-primary" />
        </div>
      }
      {...props}
    />
  );
});
OrbitHero.displayName = "OrbitHero";
export { OrbitHero };
