"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "../lib/utils";
import { useMotionOk } from "../lib/sections";

export interface PriceAnchorProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  "aria-label": string;
  /** The struck-through anchor price. */
  anchor: string;
  /** The current price. */
  current: string;
  period?: string;
  /** Pill next to the price, e.g. "Save 30%". */
  saveLabel?: string;
  align?: "left" | "center";
}

/** Price anchor: the old price's strike line draws itself in view, the new price leads. */
const PriceAnchor = React.forwardRef<HTMLElement, PriceAnchorProps>(
  ({ className, "aria-label": ariaLabel, anchor, current, period, saveLabel, align = "left", ...props }, ref) => {
    const motionOk = useMotionOk();
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
        <div className={cn("mx-auto max-w-3xl px-4 py-8 sm:px-6", align === "center" && "text-center")}>
          <div className={cn("flex flex-wrap items-baseline gap-x-3 gap-y-1", align === "center" && "justify-center")}>
            <span className="relative inline-block text-lg tabular-nums text-muted-foreground sm:text-xl">
              <span className="sr-only">Was {anchor}</span>
              <span aria-hidden>{anchor}</span>
              {motionOk ? (
                <motion.span
                  aria-hidden
                  className="absolute left-0 right-0 top-1/2 h-px origin-left bg-current"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                />
              ) : (
                <span aria-hidden className="absolute left-0 right-0 top-1/2 h-px bg-current" />
              )}
            </span>
            <span className="text-3xl font-semibold tabular-nums tracking-tight text-foreground sm:text-4xl">
              {current}
              {period && <span className="text-sm font-normal text-muted-foreground"> {period}</span>}
            </span>
            {saveLabel && (
              <span className="rounded-full bg-primary px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-primary-foreground">
                {saveLabel}
              </span>
            )}
          </div>
        </div>
      </section>
    );
  }
);
PriceAnchor.displayName = "PriceAnchor";

export { PriceAnchor };
