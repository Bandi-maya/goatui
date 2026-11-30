"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { SectionHead } from "../lib/sections";

export interface FeatureGridItemWorker {
  icon?: React.ReactNode;
  title: string;
  description?: string;
}

export interface FeatureGridPropsWorker extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  "aria-label": string;
  eyebrow?: string;
  title?: string;
  sub?: string;
  items?: FeatureGridItemWorker[];
  /** Column count at the large breakpoint. Default 3. */
  columns?: 2 | 3;
}

/** Uniform grid of feature tiles with an icon chip, lifting slightly on hover. */
const FeatureGridWorker = React.forwardRef<HTMLElement, FeatureGridPropsWorker>(
  ({ className, "aria-label": ariaLabel, eyebrow, title, sub, items = [], columns = 3, ...props }, ref) => (
    <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
        <SectionHead eyebrow={eyebrow} title={title} sub={sub} center className="mx-auto" />
        {items.length > 0 && (
          <div className={cn("mt-8 grid grid-cols-1 gap-3 sm:mt-10 sm:grid-cols-2 sm:gap-4", columns === 3 ? "lg:grid-cols-3" : "lg:grid-cols-2")}>
            {items.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-border bg-card p-4 transition-all hover:-translate-y-0.5 hover:border-foreground/20 hover:shadow-sm motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-6"
              >
                {item.icon && (
                  <div className="inline-flex size-10 items-center justify-center rounded-lg bg-muted text-foreground">{item.icon}</div>
                )}
                <h3 className={cn("text-sm font-semibold text-foreground sm:text-base", item.icon && "mt-3")}>{item.title}</h3>
                {item.description && <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{item.description}</p>}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
);
FeatureGridWorker.displayName = "FeatureGridWorker";

export { FeatureGridWorker };
