"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface StepsSectionStep {
  title: string;
  description?: React.ReactNode;
  icon?: React.ReactNode;
}

export interface StepsSectionProps extends React.HTMLAttributes<HTMLElement> {
  steps?: StepsSectionStep[];
  /** Optional media slot beside the steps. */
  media?: React.ReactNode;
}

/** Migration of gallery steps-1 (goat-blocks): vertical icon steps with connecting line. Blue accent converted to primary token. */
export const StepsSection = React.forwardRef<HTMLElement, StepsSectionProps>(function StepsSection(
  { className, steps = [], media, ...props }, ref
) {
  return (
    <section ref={ref} className={cn("w-full text-muted-foreground", className)} {...props}>
      <div className="mx-auto flex max-w-7xl flex-wrap px-4 py-16 sm:px-6 lg:px-8">
        <div className={cn(media && "md:w-1/2 md:pe-10 md:py-6 lg:w-2/5")}>
          <ol className="flex w-full flex-wrap">
            {steps.map((step, i) => {
              const last = i === steps.length - 1;
              return (
                <li key={i} className={cn("relative flex", !last && "pb-12")}>
                  {!last && (
                    <div className="absolute inset-0 flex w-10 items-center justify-center" aria-hidden>
                      <div className="pointer-events-none h-full w-1 bg-muted" />
                    </div>
                  )}
                  <div className="relative z-10 inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    {step.icon ?? <span className="text-sm font-semibold tabular-nums">{i + 1}</span>}
                  </div>
                  <div className="grow ps-4">
                    <h3 className="mb-1 text-sm font-medium tracking-wider text-foreground">{step.title}</h3>
                    {step.description && <p className="leading-relaxed">{step.description}</p>}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
        {media && <div className="mt-12 w-full rounded-lg object-cover md:mt-0 md:w-1/2 lg:w-3/5">{media}</div>}
      </div>
    </section>
  );
});
