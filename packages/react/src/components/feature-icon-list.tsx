"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { SectionCtas, SectionHead, type SectionCta } from "../lib/sections";

export interface FeatureIconListItem {
  icon?: React.ReactNode;
  title: string;
  description?: string;
}

export interface FeatureIconListProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  "aria-label": string;
  eyebrow?: string;
  title?: string;
  sub?: string;
  items?: FeatureIconListItem[];
  primaryCta?: SectionCta;
  secondaryCta?: SectionCta;
}

/** Split layout: sticky intro copy beside a divided list of icon features. */
const FeatureIconList = React.forwardRef<HTMLElement, FeatureIconListProps>(
  ({ className, "aria-label": ariaLabel, eyebrow, title, sub, items = [], primaryCta, secondaryCta, ...props }, ref) => (
    <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
      <div className="mx-auto grid max-w-5xl gap-8 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <SectionHead eyebrow={eyebrow} title={title} sub={sub} />
          <SectionCtas primary={primaryCta} secondary={secondaryCta} className="mt-6" />
        </div>
        {items.length > 0 && (
          <ul className="divide-y divide-border border-y border-border">
            {items.map((item) => (
              <li key={item.title} className="group flex items-start gap-3 py-4 sm:gap-4 sm:py-5">
                {item.icon && (
                  <div className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-border text-foreground transition-colors group-hover:border-primary group-hover:text-primary motion-reduce:transition-none">
                    {item.icon}
                  </div>
                )}
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold text-foreground sm:text-base">{item.title}</h3>
                  {item.description && <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.description}</p>}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
);
FeatureIconList.displayName = "FeatureIconList";

export { FeatureIconList };
