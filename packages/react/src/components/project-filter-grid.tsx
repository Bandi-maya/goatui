"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { SPRING } from "./carousel-shared";

export interface ProjectFilterItem {
  src: string;
  title: string;
  /** Category label shown on the card and used by the filter chips. */
  category: string;
  /** Small right-aligned meta, e.g. a year. */
  meta?: string;
}

export interface ProjectFilterGridProps extends React.HTMLAttributes<HTMLElement> {
  /** Portfolio items. */
  items: readonly ProjectFilterItem[];
  /** Explicit chip order; "All" is prepended. Defaults to first-seen category order. */
  categories?: readonly string[];
  /** Label of the reset chip. */
  allLabel?: string;
  /** Called when the filter changes. */
  onFilterChange?: (category: string) => void;
}

/** Portfolio cards with working category filter chips; layout springs reflow the grid. */
const ProjectFilterGrid = React.forwardRef<HTMLElement, ProjectFilterGridProps>(
  ({ items, categories, allLabel = "All", onFilterChange, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const cats = React.useMemo(
      () => [allLabel, ...(categories ?? Array.from(new Set(items.map((p) => p.category))))],
      [items, categories, allLabel]
    );
    const [cat, setCat] = React.useState(allLabel);

    const pick = (c: string) =>
      setCat((a) => {
        if (c !== a) onFilterChange?.(c);
        return c;
      });
    const shown = items.filter((p) => cat === allLabel || p.category === cat);

    return (
      <section
        ref={ref}
        className={cn("w-full max-w-2xl select-none", className)}
        role="region"
        aria-roledescription="gallery"
        aria-label={props["aria-label"] ?? "Project gallery with filter"}
        {...props}
      >
        <div className="mb-3 flex flex-wrap gap-1.5" role="tablist" aria-label="Filter projects">
          {cats.map((c) => (
            <button
              key={c}
              type="button"
              role="tab"
              aria-selected={cat === c}
              onClick={() => pick(c)}
              className={cn(
                "relative rounded-full px-3 py-1 text-[11px] font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                cat === c ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground"
              )}
            >
              {cat === c ? (
                <motion.span
                  layoutId="prj-filter-pill"
                  transition={reduce ? { duration: 0 } : SPRING}
                  className="absolute inset-0 rounded-full bg-primary"
                  aria-hidden
                />
              ) : null}
              <span className="relative">{c}</span>
            </button>
          ))}
        </div>
        <motion.div layout className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {shown.map((p) => (
              <motion.figure
                key={p.src}
                layout
                initial={{ opacity: 0, scale: reduce ? 1 : 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: reduce ? 1 : 0.92 }}
                transition={reduce ? { duration: 0.15 } : SPRING}
                className="group m-0 overflow-hidden rounded-md border border-border bg-card shadow-sm"
              >
                <div className="overflow-hidden">
                  <img
                    src={p.src}
                    alt={p.title}
                    draggable={false}
                    className="aspect-[3/2] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <figcaption className="flex items-center justify-between gap-2 px-2.5 py-2">
                  <span className="min-w-0">
                    <span className="block truncate text-[11px] font-semibold text-foreground">{p.title}</span>
                    <span className="block text-[9px] uppercase tracking-wide text-muted-foreground">
                      {p.category}
                      {p.meta ? ` · ${p.meta}` : ""}
                    </span>
                  </span>
                </figcaption>
              </motion.figure>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>
    );
  }
);
ProjectFilterGrid.displayName = "ProjectFilterGrid";

export { ProjectFilterGrid };
