"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { SectionCtas, type SectionCta } from "../lib/sections";

export interface CtaBannerSplitProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  "aria-label": string;
  title?: string;
  sub?: string;
  primaryCta?: SectionCta;
  secondaryCta?: SectionCta;
}

/** Full-width bordered strip with copy on the left and actions on the right. */
const CtaBannerSplit = React.forwardRef<HTMLElement, CtaBannerSplitProps>(
  ({ className, "aria-label": ariaLabel, title, sub, primaryCta, secondaryCta, ...props }, ref) => (
    <section ref={ref} aria-label={ariaLabel} className={cn("w-full border-y border-border", className)} {...props}>
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-6 sm:py-12">
        <div className="min-w-0 max-w-xl">
          {title && <h2 className="text-balance text-xl font-semibold tracking-tight text-foreground sm:text-2xl">{title}</h2>}
          {sub && <p className="mt-2 text-sm text-muted-foreground sm:text-base">{sub}</p>}
        </div>
        <SectionCtas primary={primaryCta} secondary={secondaryCta} className="shrink-0" />
      </div>
    </section>
  )
);
CtaBannerSplit.displayName = "CtaBannerSplit";

export { CtaBannerSplit };
