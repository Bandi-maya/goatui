"use client";

import * as React from "react";
import { useReducedMotion } from "framer-motion";
import { HeroCtas, HeroEyebrow, HeroSub, HeroTitle, type HeroBaseProps } from "../lib/hero";
import { cn } from "../lib/utils";

export interface TerminalHeroProps extends HeroBaseProps {
  /** Lines typed in sequence; lines starting with "$" render as commands. */
  lines: readonly string[];
  /** Milliseconds per character. Default 34. */
  typeSpeed?: number;
  /** Pause after a line completes. Default 1500. */
  linePause?: number;
}

/** Hero with a live terminal typing commands on the side. */
const TerminalHero = React.forwardRef<HTMLElement, TerminalHeroProps>(
  ({ eyebrow, title, sub, lines, typeSpeed = 34, linePause = 1500, className, "aria-label": ariaLabel, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [li, setLi] = React.useState(0);
    const [ch, setCh] = React.useState(0);
    React.useEffect(() => {
      if (reduce || lines.length === 0) return;
      const line = lines[li] ?? "";
      if (ch < line.length) {
        const t = setTimeout(() => setCh((v) => v + 1), typeSpeed);
        return () => clearTimeout(t);
      }
      const t = setTimeout(() => {
        setLi((v) => (v + 1) % lines.length);
        setCh(0);
      }, linePause);
      return () => clearTimeout(t);
    }, [li, ch, lines, typeSpeed, linePause, reduce]);
    if (lines.length === 0) return null;
    const shown = reduce ? lines.length - 1 : li;
    const partial = reduce ? lines[lines.length - 1] : (lines[li] ?? "").slice(0, ch);
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full rounded-xl border border-border bg-card px-5 py-10 sm:px-8", className)} {...props}>
        <div className="flex flex-col items-center gap-8 sm:flex-row sm:justify-between">
          <div className="max-w-md">
            {eyebrow && <HeroEyebrow>{eyebrow}</HeroEyebrow>}
            <HeroTitle>{title}</HeroTitle>
            {sub && <HeroSub>{sub}</HeroSub>}
            <HeroCtas {...props} />
          </div>
          <div aria-hidden="true" className="w-full max-w-sm shrink-0 overflow-hidden rounded-lg border border-border bg-muted/40 shadow-sm">
            <div className="flex gap-1 border-b border-border bg-card px-2.5 py-1.5">
              <span className="h-2 w-2 rounded-full bg-muted-foreground/30" />
              <span className="h-2 w-2 rounded-full bg-muted-foreground/30" />
              <span className="h-2 w-2 rounded-full bg-muted-foreground/30" />
            </div>
            <div className="min-h-28 space-y-1 p-3 font-mono text-[11px]">
              {lines.slice(0, shown).map((l, i) => (
                <p key={i} className={l.startsWith("$") ? "text-foreground" : "text-muted-foreground"}>
                  {l}
                </p>
              ))}
              <p className="text-foreground">
                {partial}
                <span className={cn("ml-0.5 inline-block h-3 w-1.5 bg-primary align-middle", !reduce && "animate-pulse")} />
              </p>
            </div>
          </div>
        </div>
      </section>
    );
  }
);
TerminalHero.displayName = "TerminalHero";

export { TerminalHero };
