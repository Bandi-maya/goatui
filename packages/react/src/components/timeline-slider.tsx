"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import {
  CircleBtn,
  ChevronLeftIcon,
  ChevronRightIcon,
  SPRING,
  mod,
  useT,
  type CarouselSlide,
} from "./carousel-shared";

export interface TimelineItem {
  /** Pill label, e.g. a year. */
  label: string;
  /** Caption line for the active entry. */
  note?: string;
}

const TL_VARIANTS = {
  enter: (d: number) => ({ x: d * 56, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (d: number) => ({ x: d * -56, opacity: 0 }),
};

export interface TimelineSliderProps extends React.HTMLAttributes<HTMLElement> {
  /** Entries on the rail. */
  items: readonly TimelineItem[];
  /** Photos; the active entry shows items[i] modulo slides.length. */
  slides: readonly CarouselSlide[];
  /** Called when the active entry changes. */
  onIndexChange?: (index: number) => void;
  /** Helper line under the rail; empty string hides it. */
  hint?: string;
}

/** Rail of entries with a springing active pill; content slides directionally. */
const TimelineSlider = React.forwardRef<HTMLElement, TimelineSliderProps>(
  ({ items, slides, onIndexChange, hint = "The active pill springs along the rail.", className, ...props }, ref) => {
    const t = useT();
    const reduce = useReducedMotion();
    const [[index, dir], setIndex] = React.useState<[number, number]>([0, 0]);
    const n = items.length;

    const commit = (i: number, d: number) => {
      setIndex(([p]) => {
        if (i !== p) onIndexChange?.(i);
        return [i, d];
      });
    };
    const go = (d: number) => {
      if (n === 0) return;
      setIndex(([p]) => {
        const v = mod(p + d, n);
        if (v !== p) onIndexChange?.(v);
        return [v, d];
      });
    };

    const cur = n > 0 ? items[index] : undefined;
    const slide = slides.length > 0 ? slides[index % slides.length] : undefined;

    return (
      <section
        ref={ref}
        className={cn("w-full max-w-2xl select-none", className)}
        role="region"
        aria-roledescription="carousel"
        aria-label={props["aria-label"] ?? "Timeline slider"}
        {...props}
      >
        <div className="relative overflow-hidden rounded-md border border-border bg-card shadow-sm">
          {cur && slide ? (
            <AnimatePresence initial={false} custom={dir} mode="popLayout">
              <motion.figure
                key={cur.label}
                custom={dir}
                variants={TL_VARIANTS}
                initial="enter"
                animate="center"
                exit="exit"
                transition={t}
                className="m-0"
              >
                <div className="relative">
                  <img src={slide.src} alt={slide.alt} className="h-44 w-full object-cover sm:h-56" draggable={false} />
                  <span className="absolute left-3 top-3 rounded-md bg-black/55 px-2 py-1 font-mono text-xs font-bold text-white">
                    {cur.label}
                  </span>
                </div>
                <figcaption className="flex items-center justify-between gap-2 px-3 py-2.5">
                  <span className="min-w-0 truncate text-xs font-semibold text-foreground">{cur.note ?? slide.title ?? slide.alt}</span>
                  {slide.title ? <span className="shrink-0 text-[10px] uppercase tracking-widest text-muted-foreground">{slide.title}</span> : null}
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          ) : null}
        </div>
        <div className="mt-3 flex items-center gap-2">
          <CircleBtn onClick={() => go(-1)} label="Previous entry" className="h-7 w-7 shrink-0" disabled={n === 0}>
            <ChevronLeftIcon size={14} />
          </CircleBtn>
          <div className="flex flex-1 items-center justify-between gap-1" role="tablist" aria-label="Timeline entries">
            {items.map((y, i) => (
              <button
                key={y.label}
                type="button"
                role="tab"
                aria-selected={i === index}
                onClick={() => commit(i, i > index ? 1 : -1)}
                className="relative flex-1 rounded-md px-1 py-1.5 text-[10px] font-bold focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none sm:text-[11px]"
              >
                {i === index ? (
                  <motion.span
                    layoutId="tl-active"
                    transition={reduce ? { duration: 0 } : SPRING}
                    className="absolute inset-0 rounded-md bg-primary"
                  />
                ) : null}
                <span className={cn("relative", i === index ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground")}>
                  {y.label}
                </span>
              </button>
            ))}
          </div>
          <CircleBtn onClick={() => go(1)} label="Next entry" className="h-7 w-7 shrink-0" disabled={n === 0}>
            <ChevronRightIcon size={14} />
          </CircleBtn>
        </div>
        {hint ? <p className="mt-2 text-center text-[11px] text-muted-foreground">{hint}</p> : null}
      </section>
    );
  }
);
TimelineSlider.displayName = "TimelineSlider";

export { TimelineSlider };
