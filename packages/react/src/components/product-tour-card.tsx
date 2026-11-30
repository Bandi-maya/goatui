"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { ChevronLeftIcon, ChevronRightIcon, CompassIcon } from "../lib/icons";
import { Button } from "./button";

export interface TourCardStep {
  id: string;
  title: string;
  body: string;
  /** Short visual caption shown in the media slot, e.g. an emoji or short label. */
  media?: string;
}

export interface ProductTourCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  steps?: TourCardStep[];
  initialStep?: number;
  onStepChange?: (index: number) => void;
  onDone?: () => void;
  onSkip?: () => void;
}

const SPRING = { type: "spring" as const, stiffness: 380, damping: 30 };

const DEFAULT_STEPS: TourCardStep[] = [
  { id: "nav", title: "Find anything fast", body: "The sidebar keeps projects, people and settings one click away.", media: "01" },
  { id: "share", title: "Share in one tap", body: "Every page has a share menu with link, email and embed options.", media: "02" },
  { id: "keys", title: "Move with the keyboard", body: "Press / to search and ? to see every shortcut.", media: "03" },
];

const ProductTourCard = React.forwardRef<HTMLDivElement, ProductTourCardProps>(
  ({ steps = DEFAULT_STEPS, initialStep = 0, onStepChange, onDone, onSkip, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [index, setIndex] = React.useState(Math.min(Math.max(initialStep, 0), steps.length - 1));
    const step = steps[index];
    const last = index === steps.length - 1;

    const go = (next: number) => {
      const clamped = Math.min(Math.max(next, 0), steps.length - 1);
      setIndex(clamped);
      onStepChange?.(clamped);
    };

    if (!step) return null;

    return (
      <div ref={ref} role="dialog" aria-label={`Tour step ${index + 1} of ${steps.length}`} className={cn("w-full max-w-xs overflow-hidden rounded-2xl border border-border bg-popover text-popover-foreground shadow-lg", className)} {...props}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={step.id}
            initial={reduce ? false : { opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduce ? undefined : { opacity: 0, x: -18 }}
            transition={reduce ? { duration: 0 } : SPRING}
          >
            <div className="flex h-24 items-center justify-center bg-muted">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-card text-sm font-bold shadow-sm">
                {step.media ?? <CompassIcon className="h-5 w-5 text-primary" />}
              </span>
            </div>
            <div className="p-4">
              <p className="font-semibold tracking-tight">{step.title}</p>
              <p className="mt-1 text-sm text-muted-foreground">{step.body}</p>
            </div>
          </motion.div>
        </AnimatePresence>
        <div className="flex items-center gap-2 border-t border-border px-4 py-3">
          <div className="flex items-center gap-1.5" aria-hidden>
            {steps.map((s, i) => (
              <span key={s.id} className={cn("h-1.5 rounded-full transition-all", i === index ? "w-4 bg-primary" : "w-1.5 bg-muted-foreground/30")} />
            ))}
          </div>
          <button type="button" onClick={onSkip} className="ml-1 text-xs font-medium text-muted-foreground hover:text-foreground">Skip</button>
          <div className="ml-auto flex items-center gap-1.5">
            <Button variant="ghost" size="sm" aria-label="Previous step" disabled={index === 0} onClick={() => go(index - 1)}>
              <ChevronLeftIcon className="h-4 w-4" />
            </Button>
            <Button size="sm" onClick={() => (last ? onDone?.() : go(index + 1))}>
              {last ? "Finish" : "Next"}
              {!last ? <ChevronRightIcon className="ml-1 h-3.5 w-3.5" /> : null}
            </Button>
          </div>
        </div>
      </div>
    );
  }
);
ProductTourCard.displayName = "ProductTourCard";

export { ProductTourCard };
