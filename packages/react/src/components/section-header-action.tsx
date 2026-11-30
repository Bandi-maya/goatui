"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { SectionCtas, SectionHead, type SectionCta } from "../lib/sections";

export interface SectionHeaderActionProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  "aria-label": string;
  eyebrow?: string;
  title?: string;
  sub?: string;
  primaryCta?: SectionCta;
  secondaryCta?: SectionCta;
}

/** Split section header: intro copy on the left, action buttons on the right. */
const SectionHeaderAction = React.forwardRef<HTMLElement, SectionHeaderActionProps>(
  ({ className, "aria-label": ariaLabel, eyebrow, title, sub, primaryCta, secondaryCta, ...props }, ref) => (
    <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-4 py-10 sm:flex-row sm:items-end sm:justify-between sm:gap-6 sm:px-6 sm:py-12">
        <SectionHead eyebrow={eyebrow} title={title} sub={sub} />
        <SectionCtas primary={primaryCta} secondary={secondaryCta} className="shrink-0" />
      </div>
    </section>
  )
);
SectionHeaderAction.displayName = "SectionHeaderAction";

export { SectionHeaderAction };
