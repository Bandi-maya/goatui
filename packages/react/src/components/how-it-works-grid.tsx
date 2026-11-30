"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { StepsSectionStep } from "./steps-section";

export interface HowItWorksGridProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  title?: React.ReactNode;
  description?: React.ReactNode;
  steps?: StepsSectionStep[];
  columns?: 2 | 3 | 4;
}

/** Horizontal numbered "how it works" card grid (marketing sections), companion to StepsSection. */
export const HowItWorksGrid = React.forwardRef<HTMLElement, HowItWorksGridProps>(function HowItWorksGrid(
  { className, title = "How it works", description, steps = [], columns = 3, ...props }, ref
) {
  const cols = { 2: "sm:grid-cols-2", 3: "sm:grid-cols-2 lg:grid-cols-3", 4: "sm:grid-cols-2 lg:grid-cols-4" }[columns];
  return (
    <section ref={ref} className={cn("w-full", className)} {...props}>
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="text-2xl font-semibold text-foreground sm:text-3xl">{title}</h2>
          {description && <p className="mt-4 text-pretty text-muted-foreground">{description}</p>}
        </div>
        <ol className={cn("grid gap-6", cols)}>
          {steps.map((step, i) => (
            <li key={i} className="rounded-xl border border-border bg-card p-6 text-card-foreground">
              <span className="grid size-10 place-items-center rounded-full bg-primary/10 text-sm font-bold tabular-nums text-primary" aria-hidden>
                {step.icon ?? i + 1}
              </span>
              <h3 className="mt-4 text-base font-semibold text-foreground">{step.title}</h3>
              {step.description && <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.description}</p>}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
});
