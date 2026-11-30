"use client";
import * as React from "react";
import { Hero, type HeroProps } from "./hero";

export interface CurtainHeroProps extends Omit<HeroProps, "footer"> {
  /** Layer shown on the left of the divider. */
  before: React.ReactNode;
  /** Layer shown on the right. */
  after: React.ReactNode;
  /** Controlled divider position, 0 to 100. */
  position?: number;
  defaultPosition?: number;
  onPositionChange?: (position: number) => void;
  /** Accessible name of the slider. */
  sliderLabel?: string;
}

/** Hero with a before/after curtain. The divider is a native range input, so it works with keyboard and touch. */
const CurtainHero = React.forwardRef<HTMLElement, CurtainHeroProps>(
  ({ before, after, position, defaultPosition = 50, onPositionChange, sliderLabel = "Reveal position", ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultPosition);
    const pos = position ?? inner;
    return (
      <Hero
        ref={ref}
        footer={
          <div className="relative mx-auto aspect-[16/9] w-full max-w-3xl overflow-hidden rounded-xl border border-border bg-card">
            <div className="absolute inset-0">{after}</div>
            <div data-curtain-before className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
              {before}
            </div>
            <span aria-hidden className="pointer-events-none absolute inset-y-0 w-0.5 bg-primary" style={{ left: `${pos}%` }} />
            <input
              type="range"
              min={0}
              max={100}
              value={pos}
              aria-label={sliderLabel}
              onChange={(e) => {
                const v = Number(e.target.value);
                if (position === undefined) setInner(v);
                onPositionChange?.(v);
              }}
              className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
            />
          </div>
        }
        {...props}
      />
    );
  }
);
CurtainHero.displayName = "CurtainHero";
export { CurtainHero };
