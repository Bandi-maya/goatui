"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface StickyTitleSection {
  /** Anchor id used for observation. */
  id: string;
  title: string;
  content: React.ReactNode;
}

export interface StickySectionTitleProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Sections rendered under the sticky bar; the bar swaps to the one in view. */
  sections: StickyTitleSection[];
}

/** A sticky bar whose title swaps as sections scroll past. Swap is transform/opacity only. */
const StickySectionTitle = React.forwardRef<HTMLDivElement, StickySectionTitleProps>(
  ({ sections, className, ...props }, ref) => {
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
              const idx = sections.findIndex((s) => s.id === (entry.target as HTMLElement).dataset.sectionId);
              if (idx >= 0) setCurrent(idx);
            }
          });
        },
        { rootMargin: "-40% 0px -55% 0px" }
      );
      el.querySelectorAll("[data-section-id]").forEach((n) => io.observe(n));
      return () => io.disconnect();
    }, [sections]);

    const title = sections[current]?.title ?? "";

    return (
      <div
        ref={(node) => {
          root.current = node;
          if (typeof ref === "function") ref(node);
          else if (ref) ref.current = node;
        }}
        className={cn("relative", className)}
        {...props}
      >
        <div className="sticky top-0 z-20 border-b border-border bg-background/85 py-3 backdrop-blur">
          <AnimatePresence mode="wait" initial={false}>
            <motion.h2
              key={title}
              className="px-4 text-lg font-bold"
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
            >
              {title}
            </motion.h2>
          </AnimatePresence>
        </div>
        {sections.map((s) => (
          <section key={s.id} id={s.id} data-section-id={s.id} className="px-4 py-10">
            {s.content}
          </section>
        ))}
      </div>
    );
  }
);
StickySectionTitle.displayName = "StickySectionTitle";

export { StickySectionTitle };
