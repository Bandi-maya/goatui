"use client";

import * as React from "react";
import { AnimatePresence, motion, useMotionValue, useMotionValueEvent, useReducedMotion, animate } from "framer-motion";
import { cn } from "../lib/utils";
import {
  CircleBtn,
  ChevronLeftIcon,
  ChevronRightIcon,
  SPRING,
  clamp,
  type CarouselSlide,
} from "./carousel-shared";

export interface FilmstripGalleryProps extends React.HTMLAttributes<HTMLElement> {
  /** Photos; dragging the thumb strip scrubs the main image. */
  slides: readonly CarouselSlide[];
  /** Thumb strip step in px (thumb width + gap). */
  step?: number;
  /** Called when the main image changes. */
  onIndexChange?: (index: number) => void;
  /** Helper line under the strip; empty string hides it. */
  hint?: string;
}

/** Drag the thumb strip to scrub the main image. */
const FilmstripGallery = React.forwardRef<HTMLElement, FilmstripGalleryProps>(
  ({ slides, step = 76, onIndexChange, hint = "Drag the filmstrip - the photo follows your thumb.", className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [index, setIndex] = React.useState(0);
    const x = useMotionValue(0);
    const n = slides.length;
    const clampIndex = (v: number) => clamp(v, 0, Math.max(n - 1, 0));
    const t = reduce ? { duration: 0 } : SPRING;
    const LEFT = -(n - 1) * step - 64;

    useMotionValueEvent(x, "change", (v) => {
      setIndex((i) => {
        const next = clampIndex(Math.round(-v / step));
        if (next !== i) onIndexChange?.(next);
        return next;
      });
    });

    const snapTo = (i: number) => {
      setIndex((cur) => {
        if (i !== cur) onIndexChange?.(i);
        return i;
      });
      animate(x, clamp(-i * step + 40, LEFT, 64), t);
    };
    const go = (d: number) => snapTo(clampIndex(index + d));
    const active = n > 0 ? slides[Math.min(index, n - 1)] : undefined;

    return (
      <section
        ref={ref}
        className={cn("w-full max-w-3xl select-none", className)}
        role="region"
        aria-roledescription="gallery"
        aria-label={props["aria-label"] ?? "Filmstrip gallery"}
        {...props}
      >
        <div className="relative aspect-[16/10] overflow-hidden rounded-md border border-border bg-card">
          {active ? (
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.img
                key={active.src}
                src={active.src}
                alt={active.alt}
                className="absolute inset-0 h-full w-full object-cover"
                initial={reduce ? false : { opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduce ? undefined : { opacity: 0 }}
                transition={t}
                draggable={false}
              />
            </AnimatePresence>
          ) : null}
          {active?.title ? (
            <span className="absolute bottom-2.5 left-2.5 rounded-md bg-black/55 px-2 py-1 text-[11px] font-semibold text-white">
              {active.title}{active.tag ? ` · ${active.tag}` : ""}
            </span>
          ) : null}
          {n > 0 ? (
            <span className="absolute right-2.5 top-2.5 rounded-md bg-black/55 px-2 py-1 text-[11px] font-semibold tabular-nums text-white">
              {Math.min(index, n - 1) + 1} / {n}
            </span>
          ) : null}
        </div>
        <div className="mt-3 flex items-center gap-2">
          <CircleBtn onClick={() => go(-1)} label="Previous photo" disabled={n === 0}>
            <ChevronLeftIcon size={17} />
          </CircleBtn>
          <div className="min-w-0 flex-1 overflow-hidden">
            <motion.div
              className="flex w-max cursor-grab gap-2 active:cursor-grabbing"
              drag="x"
              style={{ x }}
              dragConstraints={{ left: LEFT, right: 64 }}
              dragElastic={0.08}
              onDragEnd={() => snapTo(clampIndex(Math.round(-x.get() / step)))}
            >
              {slides.map((p, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Show ${p.title ?? p.alt}`}
                  aria-pressed={i === index}
                  onClick={() => snapTo(i)}
                  className={cn(
                    "relative h-16 w-[68px] shrink-0 overflow-hidden rounded-md border transition-all focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                    i === index ? "border-primary ring-2 ring-primary/40" : "border-border opacity-70 hover:opacity-100"
                  )}
                >
                  <img src={p.src} alt="" loading="lazy" className="h-full w-full object-cover" draggable={false} />
                </button>
              ))}
            </motion.div>
          </div>
          <CircleBtn onClick={() => go(1)} label="Next photo" disabled={n === 0}>
            <ChevronRightIcon size={17} />
          </CircleBtn>
        </div>
        {hint ? <p className="mt-2 text-center text-xs text-muted-foreground">{hint}</p> : null}
      </section>
    );
  }
);
FilmstripGallery.displayName = "FilmstripGallery";

export { FilmstripGallery };
