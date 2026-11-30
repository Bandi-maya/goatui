"use client";

import * as React from "react";
import { HeroCtas, type HeroBaseProps } from "../lib/hero";
import { cn } from "../lib/utils";

export interface DualToneHeroProps extends Omit<HeroBaseProps, "title" | "eyebrow"> {
  /** Left half: eyebrow and title on the primary slab. */
  leftEyebrow?: string;
  leftTitle: string;
  /** Right half: eyebrow and title on the quiet half. */
  rightEyebrow?: string;
  rightTitle: string;
  title?: string;
}

/** Split hero: a solid primary slab beside a quiet half. */
const DualToneHero = React.forwardRef<HTMLElement, DualToneHeroProps>(
  ({ leftEyebrow, leftTitle, rightEyebrow, rightTitle, sub, className, "aria-label": ariaLabel, ...props }, ref) => (
    <section ref={ref} aria-label={ariaLabel} className={cn("flex w-full flex-col overflow-hidden rounded-xl border border-border sm:flex-row", className)} {...props}>
      <div className="flex-1 bg-primary px-5 py-10 sm:px-8">
        {leftEyebrow && <p className="text-[11px] font-bold uppercase tracking-widest text-primary-foreground/70">{leftEyebrow}</p>}
        <h2 className="mt-2 text-3xl font-black leading-tight tracking-tight text-primary-foreground sm:text-4xl">{leftTitle}</h2>
      </div>
      <div className="flex-1 bg-card px-5 py-10 sm:px-8">
        {rightEyebrow && <p className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground">{rightEyebrow}</p>}
        <h2 className="mt-2 text-3xl font-black leading-tight tracking-tight text-foreground sm:text-4xl">{rightTitle}</h2>
        {sub && <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">{sub}</p>}
        <HeroCtas {...props} />
      </div>
    </section>
  )
);
DualToneHero.displayName = "DualToneHero";

export { DualToneHero };
