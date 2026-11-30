"use client";
import * as React from "react";
import { Hero, type HeroProps } from "./hero";
import { clamp } from "../lib/gallery-utils";
import { prefersReducedMotion } from "../lib/use-canvas-loop";

export interface MagneticHeroProps extends Omit<HeroProps, "title"> {
  /** Headline words. Each word leans toward the pointer. */
  words: string[];
  /** Pointer distance in px within which words react. */
  radius?: number;
  /** Maximum lean in px. */
  pull?: number;
}

/** Hero whose headline words lean toward the pointer. The full headline stays one heading for assistive tech. */
const MagneticHero = React.forwardRef<HTMLElement, MagneticHeroProps>(({ words, radius = 160, pull = 14, onPointerMove, onPointerLeave, ...props }, ref) => {
  const refs = React.useRef<(HTMLSpanElement | null)[]>([]);
  const [offs, setOffs] = React.useState<{ x: number; y: number }[]>(() => words.map(() => ({ x: 0, y: 0 })));
  const off = prefersReducedMotion();
  const title = (
    <span aria-label={words.join(" ")}>
      {words.map((w, i) => (
        <React.Fragment key={`${w}-${i}`}>
          <span
            ref={(el) => { refs.current[i] = el; }}
            data-magnetic-word
            aria-hidden
            className="inline-block transition-transform duration-150 ease-out"
            style={{ transform: `translate(${offs[i]?.x ?? 0}px, ${offs[i]?.y ?? 0}px)` }}
          >
            {w}
          </span>
          {i < words.length - 1 ? " " : null}
        </React.Fragment>
      ))}
    </span>
  );
  return (
    <Hero
      ref={ref}
      title={title}
      onPointerMove={(e) => {
        onPointerMove?.(e as React.PointerEvent<HTMLElement>);
        if (off) return;
        setOffs(
          words.map((_, i) => {
            const el = refs.current[i];
            if (!el) return { x: 0, y: 0 };
            const r = el.getBoundingClientRect();
            const dx = e.clientX - (r.left + r.width / 2);
            const dy = e.clientY - (r.top + r.height / 2);
            const d = Math.hypot(dx, dy) || 1;
            const k = clamp(1 - d / radius, 0, 1) * pull;
            return { x: (dx / d) * k, y: (dy / d) * k };
          })
        );
      }}
      onPointerLeave={(e) => {
        onPointerLeave?.(e as React.PointerEvent<HTMLElement>);
        setOffs(words.map(() => ({ x: 0, y: 0 })));
      }}
      {...props}
    />
  );
});
MagneticHero.displayName = "MagneticHero";
export { MagneticHero };
