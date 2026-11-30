"use client";

import * as React from "react";
import { useReducedMotion } from "framer-motion";
import { HeroCtas, HeroEyebrow, HeroTitle, type HeroBaseProps } from "../lib/hero";
import { cn } from "../lib/utils";

export interface TypingHeroProps extends HeroBaseProps {
  /** Line typed and retyped inside the mono chip. */
  line: string;
  /** Milliseconds per character. Default 70. */
  speed?: number;
}

/** Hero with a typed line inside a mono chip. */
const TypingHero = React.forwardRef<HTMLElement, TypingHeroProps>(
  ({ eyebrow, title, sub, line, speed = 70, className, "aria-label": ariaLabel, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [n, setN] = React.useState(line.length);
    React.useEffect(() => {
      if (reduce) {
        setN(line.length);
        return;
      }
      let cur = line.length;
      let dir = -1;
      const t = setInterval(() => {
        cur += dir;
        if (cur <= 0) dir = 1;
        if (cur >= line.length) dir = -1;
        setN(cur);
      }, speed);
      return () => clearInterval(t);
    }, [line, speed, reduce]);
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full rounded-xl border border-border bg-card px-5 py-12 sm:px-8", className)} {...props}>
        <div className="max-w-xl">
          {eyebrow && <HeroEyebrow>{eyebrow}</HeroEyebrow>}
          <HeroTitle>{title}</HeroTitle>
          <p aria-label={line} className="mt-4 inline-flex max-w-full items-center rounded-md border border-border bg-muted/40 px-3 py-2 font-mono text-xs text-foreground">
            <span aria-hidden="true" className="truncate">
              {line.slice(0, n)}
              <span className={cn("ml-0.5 inline-block h-3.5 w-1.5 bg-primary align-middle", !reduce && "animate-pulse")} />
            </span>
          </p>
          {sub && <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">{sub}</p>}
          <HeroCtas {...props} />
        </div>
      </section>
    );
  }
);
TypingHero.displayName = "TypingHero";

export { TypingHero };
