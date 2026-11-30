"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "../lib/utils";
import {
  CircleBtn,
  ChevronLeftIcon,
  ChevronRightIcon,
  noScrollBar,
  useT,
  type CarouselSlide,
} from "./carousel-shared";

export interface FilterPillStripProps extends React.HTMLAttributes<HTMLElement> {
  /** Cards; `tag` drives the filter pills. */
  slides: readonly CarouselSlide[];
  /** Label of the "everything" pill. */
  allLabel?: string;
  /** Controlled active tag. */
  tag?: string;
  /** Called when a pill is picked. */
  onTagChange?: (tag: string) => void;
  /** Helper line under the grid; empty string hides it. */
  hint?: string;
}

/** Pill scroller filters the cards beneath with layout motion. */
const FilterPillStrip = React.forwardRef<HTMLElement, FilterPillStripProps>(
  ({ slides, allLabel = "All", tag, onTagChange, hint = "Pick a pill to filter the collection.", className, ...props }, ref) => {
    const t = useT();
    const tags = React.useMemo(
      () => [allLabel, ...Array.from(new Set(slides.map((s) => s.tag).filter((x): x is string => Boolean(x))))],
      [slides, allLabel]
    );
    const [inner, setInner] = React.useState(allLabel);
    const active = tag ?? inner;
    const railRef = React.useRef<HTMLDivElement>(null);
    const items = slides.filter((s) => active === allLabel || s.tag === active);

    const pick = (g: string) => {
      if (tag === undefined) setInner(g);
      if (g !== active) onTagChange?.(g);
    };

    const nudge = (d: number) => {
      const el = railRef.current;
      if (!el) return;
      if (typeof el.scrollBy === "function") el.scrollBy({ left: d * 140, behavior: "smooth" });
      else el.scrollLeft += d * 140;
    };

    return (
      <section
        ref={ref}
        className={cn("w-full max-w-3xl select-none", className)}
        role="region"
        aria-label={props["aria-label"] ?? "Filter pill strip"}
        {...props}
      >
        <div className="relative flex items-center gap-2">
          <CircleBtn onClick={() => nudge(-1)} label="Scroll filters left" className="h-7 w-7 shrink-0">
            <ChevronLeftIcon size={14} />
          </CircleBtn>
          <div
            ref={railRef}
            className={cn(
              "flex flex-1 gap-2 overflow-x-auto py-1 [mask-image:linear-gradient(to_right,transparent,black_3%,black_97%,transparent)]",
              noScrollBar
            )}
          >
            {tags.map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => pick(g)}
                aria-pressed={active === g}
                className={cn(
                  "shrink-0 rounded-md border px-3 py-1.5 text-xs font-bold transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                  active === g
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-muted-foreground hover:text-foreground"
                )}
              >
                {g}
              </button>
            ))}
          </div>
          <CircleBtn onClick={() => nudge(1)} label="Scroll filters right" className="h-7 w-7 shrink-0">
            <ChevronRightIcon size={14} />
          </CircleBtn>
        </div>
        <motion.div layout className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {items.map((s, i) => (
              <motion.figure
                key={`${s.src}-${i}`}
                layout
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={t}
                className="overflow-hidden rounded-md border border-border bg-card shadow-sm"
              >
                <img src={s.src} alt={s.alt} className="h-24 w-full object-cover" draggable={false} />
                <figcaption className="flex items-center justify-between px-2.5 py-1.5">
                  <span className="text-[11px] font-semibold text-foreground">{s.title ?? s.alt}</span>
                  {s.tag ? <span className="text-[9px] uppercase tracking-wide text-muted-foreground">{s.tag}</span> : null}
                </figcaption>
              </motion.figure>
            ))}
          </AnimatePresence>
        </motion.div>
        {hint ? <p className="mt-2 text-center text-[11px] text-muted-foreground">{hint}</p> : null}
      </section>
    );
  }
);
FilterPillStrip.displayName = "FilterPillStrip";

export { FilterPillStrip };
