"use client";

import * as React from "react";
import { cn, motion, Reveal, headBase, useIds, useSingleOpen, useT, KitIcon, type SingleOpenProps } from "../lib/accordion-kit";

export interface ReviewItem {
  value: string;
  author: string;
  /** Rating from 0 to 5. */
  stars: number;
  title: string;
  body: React.ReactNode;
}

export interface ReviewsAccordionProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange">, SingleOpenProps {
  reviews: readonly ReviewItem[];
}

/** Star rows. Opening springs the stars into a staggered pulse and reveals the review. */
const ReviewsAccordion = React.forwardRef<HTMLDivElement, ReviewsAccordionProps>(
  ({ reviews, value, defaultValue, onValueChange, className, ...props }, ref) => {
    const d = useSingleOpen({ value, defaultValue, onValueChange });
    const ids = useIds();
    const t = useT();
    return (
      <div ref={ref} className={cn("w-full rounded-xl border border-border bg-card text-card-foreground", className)} {...props}>
        {reviews.map((r) => {
          const open = d.isOpen(r.value);
          return (
            <div key={r.value} className="border-b border-border last:border-b-0">
              <h3>
                <button type="button" id={ids.h(r.value)} aria-expanded={open} aria-controls={ids.p(r.value)} onClick={() => d.toggle(r.value)} className={cn(headBase, "px-4 py-2")}>
                  <span aria-hidden="true" className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-muted text-xs font-semibold">{r.author[0]}</span>
                  <span className="flex min-w-0 flex-1 flex-col">
                    <span className="text-xs text-muted-foreground">{r.author}</span>
                    <span className="truncate">{r.title}</span>
                  </span>
                  <span role="img" aria-label={`${r.stars} out of 5 stars`} className="flex shrink-0 gap-0.5">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <motion.span key={s} animate={{ scale: open && s <= r.stars ? [1, 1.4, 1] : 1 }} transition={{ ...t({ duration: 0.4 }), delay: s * 0.05 }} className={s <= r.stars ? "text-primary" : "text-border"}>
                        <KitIcon name="star" size={12} />
                      </motion.span>
                    ))}
                  </span>
                </button>
              </h3>
              <Reveal open={open} id={ids.p(r.value)} labelledBy={ids.h(r.value)}>
                <p className="px-4 pb-4 pl-[60px] text-sm leading-relaxed text-muted-foreground">{r.body}</p>
              </Reveal>
            </div>
          );
        })}
      </div>
    );
  }
);
ReviewsAccordion.displayName = "ReviewsAccordion";

export { ReviewsAccordion };
