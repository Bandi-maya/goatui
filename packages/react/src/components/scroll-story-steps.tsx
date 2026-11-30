"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface StoryStep {
  title: string;
  body: string;
  /** Visual pinned beside the steps while this one is active. */
  visual?: React.ReactNode;
}

export interface ScrollStoryStepsProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Steps scrolled on one side while the visual stays pinned. */
  steps: StoryStep[];
}

/** A pinned visual swaps as story steps scroll by - scrollytelling without layout shifts. */
const ScrollStorySteps = React.forwardRef<HTMLDivElement, ScrollStoryStepsProps>(
  ({ steps, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [current, setCurrent] = React.useState(0);
    const root = React.useRef<HTMLDivElement | null>(null);

    React.useEffect(() => {
      const el = root.current;
      if (!el || typeof IntersectionObserver === "undefined") return;
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const idx = Number((entry.target as HTMLElement).dataset.stepIndex);
              if (!Number.isNaN(idx)) setCurrent(idx);
            }
          });
        },
        { rootMargin: "-45% 0px -45% 0px" }
      );
      el.querySelectorAll("[data-step-index]").forEach((n) => io.observe(n));
      return () => io.disconnect();
    }, [steps]);

    const visual = steps[current]?.visual;

    return (
      <div
        ref={(node) => {
          root.current = node;
          if (typeof ref === "function") ref(node);
          else if (ref) ref.current = node;
        }}
        className={cn("grid gap-8 md:grid-cols-2", className)}
        {...props}
      >
        <div className="space-y-[40vh] py-[20vh]">
          {steps.map((step, i) => (
            <section
              key={step.title}
              data-step-index={i}
              className={cn(
                "rounded-xl border p-6 transition-colors duration-300",
                current === i ? "border-primary/50 bg-card" : "border-border bg-card/50 opacity-60"
              )}
            >
              <h3 className="text-lg font-bold">{step.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{step.body}</p>
            </section>
          ))}
        </div>
        <div className="relative hidden md:block">
          <div className="sticky top-24 grid h-72 place-items-center overflow-hidden rounded-xl border border-border bg-secondary/40">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={current}
                initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 1.02 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
              >
                {visual ?? <span className="text-4xl font-black text-muted-foreground/40">{current + 1}</span>}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    );
  }
);
ScrollStorySteps.displayName = "ScrollStorySteps";

export { ScrollStorySteps };
