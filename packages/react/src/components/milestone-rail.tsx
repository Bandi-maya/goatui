"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { springSoft, springBouncy, type LoaderBaseProps } from "../lib/loader-utils";
import { CheckIcon } from "../lib/icons";

export interface Milestone {
  label: string;
  /** Small secondary line, e.g. a date. */
  date?: string;
}

export interface MilestoneRailProps extends LoaderBaseProps {
  /** Milestones, in order. */
  milestones: Milestone[];
  /** Zero-based index of the last reached milestone. */
  reached: number;
  /** Called with the next index when the advance button is clicked. */
  onAdvance?: (next: number) => void;
  /** Heading above the rail. */
  title?: string;
  /** Label of the advance button. */
  advanceLabel?: string;
  /** Label once the last milestone is reached. */
  doneLabel?: string;
  /** Small caption below. Omit to hide. */
  caption?: string;
}

/** Delivery-line rail whose dots pop as progress reaches them. */
export const MilestoneRail = React.forwardRef<HTMLDivElement, MilestoneRailProps>(
  ({ milestones, reached, onAdvance, title = "Progress", advanceLabel = "Advance", doneLabel = "Done", caption, className, ...props }, ref) => {
    const rm = useReducedMotion();
    const count = Math.max(1, milestones.length - 1);
    const r = Math.max(0, Math.min(milestones.length - 1, reached));
    const done = r >= milestones.length - 1;
    return (
      <div ref={ref} className={cn("w-full max-w-105", className)} {...props}>
        <div className="flex items-center justify-between">
          <h3 className="m-0 text-sm font-semibold text-foreground">{title}</h3>
          <button
            type="button"
            className="h-8 appearance-none rounded-md border-0 bg-primary px-3 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
            disabled={done}
            onClick={() => onAdvance?.(r + 1)}
          >
            {done ? doneLabel : advanceLabel}
          </button>
        </div>
        <div className="relative mx-10 mt-9 mb-16 h-4" role="progressbar" aria-valuenow={Math.round((r / count) * 100)} aria-valuemin={0} aria-valuemax={100} aria-label={title}>
          <div className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-muted" />
          <motion.div
            className="absolute left-0 top-1/2 h-1 w-full origin-left -translate-y-1/2 rounded-full bg-primary"
            initial={false}
            animate={{ scaleX: r / count }}
            transition={springSoft}
          />
          {milestones.map((m, i) => {
            const hit = i <= r;
            return (
              <div key={m.label} className="absolute top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center" style={{ left: `${(i / count) * 100}%` }}>
                <motion.span
                  className={cn(
                    "grid size-5 place-items-center rounded-full border-2",
                    hit ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card"
                  )}
                  animate={{ scale: hit ? 1 : 0.72 }}
                  transition={springBouncy}
                >
                  {hit && (
                    <motion.span initial={rm ? false : { scale: 0, rotate: -30 }} animate={{ scale: 1, rotate: 0 }} transition={springBouncy}>
                      <CheckIcon width={10} height={10} strokeWidth={3.2} />
                    </motion.span>
                  )}
                </motion.span>
                <strong className={cn("absolute top-6 whitespace-nowrap text-[11px] font-semibold", hit ? "text-foreground" : "text-muted-foreground")}>{m.label}</strong>
                {m.date && <span className="absolute top-10 whitespace-nowrap text-[10px] text-muted-foreground">{m.date}</span>}
              </div>
            );
          })}
        </div>
        {caption && <p className="m-0 text-xs text-muted-foreground">{caption}</p>}
      </div>
    );
  }
);
MilestoneRail.displayName = "MilestoneRail";
