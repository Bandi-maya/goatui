"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { IconCheck, IconCross, SectionHead } from "../lib/sections";

export interface FeatureComparisonItem {
  label: string;
  us: boolean;
  them: boolean;
}

export interface FeatureComparisonStripProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  "aria-label": string;
  eyebrow?: string;
  title?: string;
  sub?: string;
  usLabel?: string;
  themLabel?: string;
  items?: FeatureComparisonItem[];
}

/** Compact us-vs-them strip: two labeled columns of ticked and crossed features. */
const FeatureComparisonStrip = React.forwardRef<HTMLElement, FeatureComparisonStripProps>(
  ({ className, "aria-label": ariaLabel, eyebrow, title, sub, usLabel = "Us", themLabel = "Others", items = [], ...props }, ref) => (
    <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
        <SectionHead eyebrow={eyebrow} title={title} sub={sub} center className="mx-auto" />
        {items.length > 0 && (
          <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-4">
            {([{ label: usLabel, key: "us" as const, featured: true }, { label: themLabel, key: "them" as const, featured: false }]).map((col) => (
              <div
                key={col.key}
                className={cn(
                  "rounded-xl border p-3 sm:p-5",
                  col.featured ? "border-primary/40 bg-card" : "border-border bg-muted/40"
                )}
              >
                <p className={cn("text-xs font-semibold uppercase tracking-wide sm:text-sm", col.featured ? "text-foreground" : "text-muted-foreground")}>
                  {col.label}
                </p>
                <ul className="mt-3 space-y-2 sm:space-y-2.5">
                  {items.map((item) => {
                    const on = col.key === "us" ? item.us : item.them;
                    return (
                      <li key={item.label} className="flex items-start gap-2 text-xs sm:text-sm">
                        {on ? (
                          <>
                            <IconCheck size={16} className="mt-0.5 shrink-0 text-primary" />
                            <span className="sr-only">Included: </span>
                          </>
                        ) : (
                          <>
                            <IconCross size={16} className="mt-0.5 shrink-0 text-muted-foreground/60" />
                            <span className="sr-only">Not included: </span>
                          </>
                        )}
                        <span className={cn("min-w-0", !on && "text-muted-foreground line-through decoration-muted-foreground/50")}>{item.label}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
);
FeatureComparisonStrip.displayName = "FeatureComparisonStrip";

export { FeatureComparisonStrip };
