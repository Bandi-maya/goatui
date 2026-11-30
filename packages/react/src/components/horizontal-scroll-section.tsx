"use client";

import * as React from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { cn } from "../lib/utils";

export interface HorizontalScrollSectionProps extends React.HTMLAttributes<HTMLElement> {
  /** Panels; vertical scroll slides them sideways. */
  panels: readonly React.ReactNode[];
  /** Tall scroll space driving the slide (vh). */
  scrollSpanVh?: number;
}

/** A pinned section where vertical scroll slides panels sideways. */
const HorizontalScrollSection = React.forwardRef<HTMLElement, HorizontalScrollSectionProps>(
  ({ panels, scrollSpanVh = 300, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const laneRef = React.useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: laneRef, offset: ["start start", "end end"] });
    const n = panels.length;
    const x = useTransform(scrollYProgress, [0, 1], ["0%", `${-(Math.max(n - 1, 0) / Math.max(n, 1)) * 100}%`]);

    return (
      <section
        ref={ref}
        className={cn("w-full select-none", className)}
        role="region"
        aria-roledescription="horizontal scroll section"
        aria-label={props["aria-label"] ?? "Horizontal scroll section"}
        {...props}
      >
        {reduce ? (
          <div className="flex snap-x snap-mandatory gap-3 overflow-x-auto no-scrollbar">
            {panels.map((p, i) => (
              <div key={i} className="w-4/5 shrink-0 snap-center">
                {p}
              </div>
            ))}
          </div>
        ) : (
          <div ref={laneRef} style={{ height: `${scrollSpanVh}vh` }}>
            <div className="sticky top-0 flex h-screen items-center overflow-hidden">
              <motion.div style={{ x }} className="flex w-max">
                {panels.map((p, i) => (
                  <div key={i} className="w-screen shrink-0 px-4 sm:w-[80vw]">
                    {p}
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        )}
      </section>
    );
  }
);
HorizontalScrollSection.displayName = "HorizontalScrollSection";

export { HorizontalScrollSection };
