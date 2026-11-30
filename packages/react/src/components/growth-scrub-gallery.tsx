"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { SOFT } from "./carousel-shared";
import { GrowthArt } from "./gallery-art";

export interface GrowthStage {
  /** Stage label, e.g. "Week 1". */
  week: string;
  /** Caption note. */
  note?: string;
}

export interface GrowthScrubGalleryProps extends React.HTMLAttributes<HTMLElement> {
  /** Stages; the slider scrubs through them (max 5 distinct drawings, then repeats). */
  stages: readonly GrowthStage[];
  /** Header title, e.g. "Tomato, from seed". */
  title?: string;
  /** Header subtitle. */
  subtitle?: string;
  /** Called when the stage changes. */
  onStageChange?: (index: number) => void;
}

/** Scrub through a plant's weeks with a slider. */
const GrowthScrubGallery = React.forwardRef<HTMLElement, GrowthScrubGalleryProps>(
  ({ stages, title, subtitle, onStageChange, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [stage, setStage] = React.useState(0);
    const n = stages.length;
    const cur = n > 0 ? stages[Math.min(stage, n - 1)] : undefined;

    return (
      <section
        ref={ref}
        className={cn("w-full max-w-xl select-none", className)}
        role="region"
        aria-roledescription="gallery"
        aria-label={props["aria-label"] ?? "Growth scrub gallery"}
        {...props}
      >
        {title || subtitle ? (
          <div className="mb-3">
            {title ? <h3 className="text-sm font-bold text-foreground">{title}</h3> : null}
            <p className="mt-0.5 text-[11px] text-muted-foreground">
              {subtitle ?? (n > 0 ? `Drag the slider through ${n} stages` : "")}
            </p>
          </div>
        ) : null}
        {cur ? (
          <figure className="overflow-hidden rounded-md border border-border bg-card shadow-sm">
            <div className="relative aspect-[8/5] w-full overflow-hidden">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div
                  key={cur.week}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={reduce ? { duration: 0.1 } : SOFT}
                >
                  <GrowthArt stage={stage} />
                </motion.div>
              </AnimatePresence>
            </div>
            <figcaption className="flex items-center justify-between gap-2 px-3 py-2">
              <span className="text-xs font-semibold text-foreground">{cur.week}</span>
              {cur.note ? <span className="truncate text-[10px] text-muted-foreground">{cur.note}</span> : null}
            </figcaption>
            <div className="px-3 pb-3">
              <input
                type="range"
                min={0}
                max={n - 1}
                step={1}
                value={stage}
                onChange={(e) => {
                  const i = Number(e.target.value);
                  setStage((a) => {
                    if (i !== a) onStageChange?.(i);
                    return i;
                  });
                }}
                aria-label="Growth stage"
                className="w-full accent-[hsl(var(--primary))]"
              />
              <div className="mt-1 flex justify-between text-[9px] tabular-nums text-muted-foreground">
                {stages.map((s) => (
                  <span key={s.week}>{s.week}</span>
                ))}
              </div>
            </div>
          </figure>
        ) : null}
      </section>
    );
  }
);
GrowthScrubGallery.displayName = "GrowthScrubGallery";

export { GrowthScrubGallery };
