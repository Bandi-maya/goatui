"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "../lib/utils";
import { IconCheck, SectionHead, useMotionOk } from "../lib/sections";

export interface AlternatingFeatureRow {
  kicker?: string;
  title: string;
  description?: string;
  bullets?: string[];
  /** Media slot for the visual side of the row. */
  media?: React.ReactNode;
}

export interface AlternatingFeatureRowsProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  "aria-label": string;
  eyebrow?: string;
  title?: string;
  sub?: string;
  rows?: AlternatingFeatureRow[];
}

/** Alternating media/copy feature rows that fade up as they scroll into view. */
const AlternatingFeatureRows = React.forwardRef<HTMLElement, AlternatingFeatureRowsProps>(
  ({ className, "aria-label": ariaLabel, eyebrow, title, sub, rows = [], ...props }, ref) => {
    const motionOk = useMotionOk();
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
        <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
          <SectionHead eyebrow={eyebrow} title={title} sub={sub} center className="mx-auto" />
          <div className={cn("space-y-12 sm:space-y-16", (eyebrow || title || sub) && "mt-10 sm:mt-14")}>
            {rows.map((row, i) => (
              <motion.div
                key={row.title}
                initial={motionOk ? { opacity: 0, y: 24 } : false}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="grid items-center gap-5 sm:gap-8 md:grid-cols-2 md:gap-10"
              >
                <div className={cn("overflow-hidden rounded-xl border border-border bg-muted", i % 2 === 1 && "md:order-2")}>
                  {row.media ?? <div className="aspect-[4/3]" aria-hidden />}
                </div>
                <div className="min-w-0">
                  {row.kicker && <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">{row.kicker}</p>}
                  <h3 className={cn("text-lg font-semibold tracking-tight text-foreground sm:text-xl", row.kicker && "mt-2")}>{row.title}</h3>
                  {row.description && <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">{row.description}</p>}
                  {row.bullets && row.bullets.length > 0 && (
                    <ul className="mt-4 space-y-2">
                      {row.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <IconCheck size={16} className="mt-0.5 shrink-0 text-primary" />
                          <span className="min-w-0">{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    );
  }
);
AlternatingFeatureRows.displayName = "AlternatingFeatureRows";

export { AlternatingFeatureRows };
