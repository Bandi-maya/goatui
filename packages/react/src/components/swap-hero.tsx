"use client";
import * as React from "react";
import { useReducedMotion } from "framer-motion";
import { Hero, type HeroProps } from "./hero";

export interface SwapHeroProps extends Omit<HeroProps, "title"> {
  /** Static first line of the headline. */
  lead: string;
  /** Phrases that swap on the second line. */
  phrases: string[];
  /** Milliseconds each phrase stays. */
  interval?: number;
}

/** Headline whose second line swaps through phrases. Pauses while hovered or focused, and stays still under reduced motion. */
const SwapHero = React.forwardRef<HTMLElement, SwapHeroProps>(({ lead, phrases, interval = 2400, onPointerEnter, onPointerLeave, onFocus, onBlur, ...props }, ref) => {
  const reduce = useReducedMotion();
  const [i, setI] = React.useState(0);
  const [paused, setPaused] = React.useState(false);
  React.useEffect(() => {
    if (reduce || paused || phrases.length < 2) return;
    const t = setTimeout(() => setI((v) => (v + 1) % phrases.length), interval);
    return () => clearTimeout(t);
  }, [i, paused, reduce, interval, phrases.length]);
  const title = (
    <>
      <span className="block">{lead}</span>
      <span className="sr-only">{phrases.join(", ")}</span>
      <span aria-hidden className="relative block h-[1.2em] overflow-hidden text-primary">
        <span data-swap-reel className="block transition-transform duration-500 ease-out motion-reduce:transition-none" style={{ transform: `translateY(-${i * 100}%)` }}>
          {phrases.map((p) => (
            <span key={p} className="block h-[1.2em] leading-[1.2em]">{p}</span>
          ))}
        </span>
      </span>
    </>
  );
  return (
    <Hero
      ref={ref}
      title={title}
      onPointerEnter={(e) => { onPointerEnter?.(e as React.PointerEvent<HTMLElement>); setPaused(true); }}
      onPointerLeave={(e) => { onPointerLeave?.(e as React.PointerEvent<HTMLElement>); setPaused(false); }}
      onFocus={(e) => { onFocus?.(e as React.FocusEvent<HTMLElement>); setPaused(true); }}
      onBlur={(e) => { onBlur?.(e as React.FocusEvent<HTMLElement>); setPaused(false); }}
      {...props}
    />
  );
});
SwapHero.displayName = "SwapHero";
export { SwapHero };
