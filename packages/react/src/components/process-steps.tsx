"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "../lib/utils";
import { SectionHead, useMotionOk } from "../lib/sections";

export interface ProcessStep {
  title: string;
  description?: string;
}

export interface ProcessStepsProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  "aria-label": string;
  eyebrow?: string;
  title?: string;
  sub?: string;
  steps?: ProcessStep[];
}

/** Numbered process steps with a connector line that draws in on scroll. */
const ProcessSteps = React.forwardRef<HTMLElement, ProcessStepsProps>(
  ({ className, "aria-label": ariaLabel, eyebrow, title, sub, steps = [], ...props }, ref) => {
    const motionOk = useMotionOk();
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
        <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
          <SectionHead eyebrow={eyebrow} title={title} sub={sub} center className="mx-auto" />
          {steps.length > 0 && (
            <div className={cn("relative", (eyebrow || title || sub) && "mt-10 sm:mt-14")}>
              <div aria-hidden className="absolute bottom-5 left-[21px] top-5 w-px bg-border sm:hidden" />
              <div aria-hidden className="absolute left-[5%] right-[5%] top-[21px] hidden h-px bg-border sm:block" />
              <motion.div
                aria-hidden
                className="absolute left-[5%] right-[5%] top-[21px] hidden h-px origin-left bg-primary sm:block"
                initial={motionOk ? { scaleX: 0 } : false}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.9, ease: "easeOut" }}
              />
              <ol className="relative flex flex-col gap-8 sm:flex-row sm:gap-4 lg:gap-8">
                {steps.map((step, i) => (
                  <motion.li
                    key={step.title}
                    initial={motionOk ? { opacity: 0, y: 16 } : false}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.45, ease: "easeOut", delay: motionOk ? i * 0.12 : 0 }}
                    className="flex min-w-0 gap-4 sm:flex-1 sm:flex-col sm:items-center sm:gap-0 sm:text-center"
                  >
                    <div className="z-10 inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-border bg-background text-sm font-semibold tabular-nums text-foreground">
                      {i + 1}
                    </div>
                    <div className="min-w-0 sm:mt-3">
                      <h3 className="text-sm font-semibold text-foreground sm:text-base">{step.title}</h3>
                      {step.description && <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{step.description}</p>}
                    </div>
                  </motion.li>
                ))}
              </ol>
            </div>
          )}
        </div>
      </section>
    );
  }
);
ProcessSteps.displayName = "ProcessSteps";

export { ProcessSteps };
