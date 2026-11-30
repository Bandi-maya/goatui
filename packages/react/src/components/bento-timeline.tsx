"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { BENTO_TILE, BentoCheckCircleIcon, BentoRocketIcon, BentoClockIcon } from "./bento-shared";

export interface BentoTimelineLane {
  title: string;
  icon?: React.ReactNode;
  /** Chip classes for the icon square. */
  chipClassName?: string;
  items: string[];
  /** 0-1; shows an animated progress bar and hint when set. */
  progress?: number | null;
  progressHint?: string;
}

export interface BentoTimelineProps extends React.ComponentPropsWithoutRef<"section"> {
  lanes?: BentoTimelineLane[];
}

const DEFAULT_LANES: BentoTimelineLane[] = [
  { title: "Shipped", icon: <BentoCheckCircleIcon size={15} strokeWidth={2} />, chipClassName: "bg-primary text-primary-foreground", items: ["Glass controls", "Token audit", "557th component"], progress: null },
  { title: "Building", icon: <BentoRocketIcon size={15} strokeWidth={2} />, chipClassName: "bg-primary/10 text-primary", items: ["Ring carousel", "CLI installer v2"], progress: 0.62, progressHint: "62% there" },
  { title: "Next", icon: <BentoClockIcon size={15} strokeWidth={2} />, chipClassName: "bg-muted text-muted-foreground", items: ["Chart packs", "Figma sync", "Blocks marketplace"], progress: null },
];

/** Timeline bento: status lanes with items and an animated progress bar. */
const BentoTimeline = React.forwardRef<HTMLElement, BentoTimelineProps>(
  ({ lanes = DEFAULT_LANES, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    return (
      <section ref={ref} className={cn("w-full max-w-3xl select-none", className)} aria-label="Timeline bento" {...props}>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {lanes.map((l) => (
            <div key={l.title} className={cn(BENTO_TILE, "flex flex-col gap-3 p-4 sm:p-5")}>
              <div className="flex items-center gap-2">
                <span className={cn("flex h-7 w-7 items-center justify-center rounded-md", l.chipClassName ?? "bg-primary/10 text-primary")}>{l.icon}</span>
                <h3 className="text-sm font-bold text-foreground">{l.title}</h3>
              </div>
              <ul className="flex flex-col gap-2">
                {l.items.map((it) => (
                  <li key={it} className="flex items-center gap-2 text-xs text-foreground">
                    <span className="h-1 w-1 shrink-0 rounded-full bg-muted-foreground" />
                    {it}
                  </li>
                ))}
              </ul>
              {l.progress != null && (
                <div className="mt-auto">
                  <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                    <motion.div
                      className="h-full rounded-full bg-primary"
                      initial={{ width: "0%" }}
                      animate={{ width: `${l.progress * 100}%` }}
                      transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 120, damping: 20 }}
                    />
                  </div>
                  {l.progressHint && <p className="mt-1.5 text-[11px] text-muted-foreground">{l.progressHint}</p>}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    );
  }
);
BentoTimeline.displayName = "BentoTimeline";

export { BentoTimeline };
