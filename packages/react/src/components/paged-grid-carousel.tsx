"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "../lib/utils";
import {
  CircleBtn,
  ChevronLeftIcon,
  ChevronRightIcon,
  Dots,
  mod,
  useT,
  type CarouselSlide,
} from "./carousel-shared";

const PAGE_VARIANTS = {
  enter: (d: number) => ({ x: d * 56, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (d: number) => ({ x: d * -56, opacity: 0 }),
};

export interface PagedGridCarouselProps extends React.HTMLAttributes<HTMLElement> {
  /** Cards split into pages of four. */
  slides: readonly CarouselSlide[];
  /** Called when the page changes. */
  onPageChange?: (page: number) => void;
  /** Helper line under the controls; empty string hides it. */
  hint?: string;
}

/** Pages of 2x2 cards slide in the direction travelled. */
const PagedGridCarousel = React.forwardRef<HTMLElement, PagedGridCarouselProps>(
  ({ slides, onPageChange, hint = "A paged shelf of cards; pages slide in the direction you travel.", className, ...props }, ref) => {
    const t = useT();
    const pages = React.useMemo(() => {
      const out: (readonly CarouselSlide[])[] = [];
      for (let i = 0; i < slides.length; i += 4) out.push(slides.slice(i, i + 4));
      return out;
    }, [slides]);
    const [[page, dir], setPage] = React.useState<[number, number]>([0, 0]);

    const go = (d: number) => {
      if (pages.length === 0) return;
      setPage(([p]) => {
        const v = mod(p + d, pages.length);
        if (v !== p) onPageChange?.(v);
        return [v, d];
      });
    };
    const pick = (i: number) =>
      setPage(([p]) => {
        if (i !== p) onPageChange?.(i);
        return [i, i > p ? 1 : -1];
      });

    const cells = pages[page] ?? [];

    return (
      <section
        ref={ref}
        className={cn("w-full max-w-2xl select-none", className)}
        role="region"
        aria-roledescription="carousel"
        aria-label={props["aria-label"] ?? "Paged grid carousel"}
        {...props}
      >
        <div className="relative overflow-hidden rounded-md border border-border bg-muted/40 p-3 shadow-sm">
          <AnimatePresence initial={false} custom={dir} mode="popLayout">
            <motion.div
              key={page}
              custom={dir}
              variants={PAGE_VARIANTS}
              initial="enter"
              animate="center"
              exit="exit"
              transition={t}
              className="grid grid-cols-2 gap-3"
              aria-live="polite"
            >
              {cells.map((s, i) => (
                <figure key={`${s.src}-${i}`} className="overflow-hidden rounded-md border border-border bg-card shadow-sm">
                  <img src={s.src} alt={s.alt} className="h-24 w-full object-cover sm:h-28" draggable={false} />
                  <figcaption className="flex items-center justify-between gap-2 px-2.5 py-1.5">
                    <span className="min-w-0 truncate text-[11px] font-semibold text-foreground">{s.title ?? s.alt}</span>
                    {s.tag ? <span className="shrink-0 text-[9px] uppercase tracking-wide text-muted-foreground">{s.tag}</span> : null}
                  </figcaption>
                </figure>
              ))}
              {cells.length < 4 &&
                Array.from({ length: 4 - cells.length }).map((_, i) => (
                  <div key={`pad-${i}`} aria-hidden className="invisible h-24 sm:h-28" />
                ))}
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="mt-3 flex items-center justify-between">
          <CircleBtn onClick={() => go(-1)} label="Previous page" disabled={pages.length === 0}>
            <ChevronLeftIcon />
          </CircleBtn>
          <Dots count={pages.length} index={page} onPick={pick} />
          <CircleBtn onClick={() => go(1)} label="Next page" disabled={pages.length === 0}>
            <ChevronRightIcon />
          </CircleBtn>
        </div>
        {hint ? <p className="mt-2 text-center text-[11px] text-muted-foreground">{hint}</p> : null}
      </section>
    );
  }
);
PagedGridCarousel.displayName = "PagedGridCarousel";

export { PagedGridCarousel };
