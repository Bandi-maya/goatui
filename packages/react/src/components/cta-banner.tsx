"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { SectionCtas, type SectionCta } from "../lib/sections";

export interface CtaBannerProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  "aria-label": string;
  eyebrow?: string;
  title?: string;
  sub?: string;
  primaryCta?: SectionCta;
  secondaryCta?: SectionCta;
}

/** Centered call-to-action banner with an eyebrow pill and a button pair. */
const CtaBanner = React.forwardRef<HTMLElement, CtaBannerProps>(
  ({ className, "aria-label": ariaLabel, eyebrow, title, sub, primaryCta, secondaryCta, ...props }, ref) => (
    <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
      <div className="mx-auto max-w-2xl px-4 py-14 text-center sm:px-6 sm:py-20">
        {eyebrow && (
          <p className="inline-flex items-center rounded-full border border-border px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
            {eyebrow}
          </p>
        )}
        {title && (
          <h2 className={cn("text-balance text-2xl font-semibold tracking-tight text-foreground sm:text-4xl", eyebrow && "mt-3")}>{title}</h2>
        )}
        {sub && <p className="mx-auto mt-3 max-w-xl text-sm text-muted-foreground sm:text-base">{sub}</p>}
        <SectionCtas primary={primaryCta} secondary={secondaryCta} center className="mt-6" />
      </div>
    </section>
  )
);
CtaBanner.displayName = "CtaBanner";

export { CtaBanner };
