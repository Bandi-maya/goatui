"use client";

import * as React from "react";
import { motion, useMotionValue, useReducedMotion, animate } from "framer-motion";
import { cn } from "../lib/utils";
import {
  CircleBtn,
  ChevronLeftIcon,
  ChevronRightIcon,
  clamp,
  pad2,
  useT,
  type CarouselSlide,
} from "./carousel-shared";

export interface DragStripCarouselProps extends React.HTMLAttributes<HTMLElement> {
  /** Photos in the strip. */
  slides: readonly CarouselSlide[];
  /** Called when the snapped card changes. */
  onIndexChange?: (index: number) => void;
  /** Helper line under the controls; empty string hides it. */
  hint?: string;
}

/** Draggable numbered photo strip that snaps to the nearest card. */
const DragStripCarousel = React.forwardRef<HTMLElement, DragStripCarouselProps>(
  ({ slides, onIndexChange, hint = "Drag the strip or step through with the chevrons.", className, ...props }, ref) => {
    const t = useT();
    const reduce = useReducedMotion();
    const wrapRef = React.useRef<HTMLDivElement>(null);
    const trackRef = React.useRef<HTMLDivElement>(null);
    const x = useMotionValue(0);
    const [index, setIndex] = React.useState(0);
    const [maxDrag, setMaxDrag] = React.useState(0);
    const [step, setStep] = React.useState(172);
    const n = slides.length;

    React.useEffect(() => {
      const measure = () => {
        const wrap = wrapRef.current;
        const track = trackRef.current;
        if (!wrap || !track) return;
        setMaxDrag(Math.max(0, track.scrollWidth - wrap.offsetWidth));
        const first = track.children[0] as HTMLElement | undefined;
        if (first && first.offsetWidth > 0) setStep(first.offsetWidth + 12);
      };
      measure();
      window.addEventListener("resize", measure);
      return () => window.removeEventListener("resize", measure);
    }, []);

    const snapTo = (i: number) => {
      if (n === 0) return;
      const clamped = clamp(i, 0, n - 1);
      if (clamped !== index) onIndexChange?.(clamped);
      setIndex(clamped);
      const target = clamp(-clamped * step, -maxDrag, 0);
      if (reduce) x.set(target);
      else animate(x, target, t);
    };

    return (
      <section
        ref={ref}
        className={cn("w-full max-w-3xl select-none", className)}
        role="region"
        aria-roledescription="carousel"
        aria-label={props["aria-label"] ?? "Drag strip carousel"}
        {...props}
      >
        <div ref={wrapRef} className="overflow-hidden rounded-md">
          <motion.div
            ref={trackRef}
            className="flex w-max cursor-grab gap-3 active:cursor-grabbing"
            style={{ x }}
            drag={reduce ? false : "x"}
            dragConstraints={{ left: -maxDrag, right: 0 }}
            dragElastic={0.08}
            onDragEnd={() => {
              const nearest = clamp(Math.round(-x.get() / step), 0, Math.max(n - 1, 0));
              snapTo(nearest);
            }}
          >
            {slides.map((s, i) => (
              <figure key={i} className="w-40 shrink-0 overflow-hidden rounded-md border border-border bg-card sm:w-48">
                <img src={s.src} alt={s.alt} className="h-28 w-full object-cover sm:h-32" draggable={false} />
                <figcaption className="flex items-baseline justify-between p-2">
                  <span className="text-[11px] font-semibold text-foreground">{s.title ?? s.alt}</span>
                  <span className="text-[10px] font-bold tabular-nums text-primary">{pad2(i + 1)}</span>
                </figcaption>
              </figure>
            ))}
          </motion.div>
        </div>
        <div className="mt-3 flex items-center justify-center gap-3">
          <CircleBtn onClick={() => snapTo(index - 1)} label="Previous photo" disabled={n === 0}>
            <ChevronLeftIcon size={18} />
          </CircleBtn>
          <span className="text-xs font-semibold tabular-nums text-muted-foreground">
            {pad2(index + 1)} / {pad2(n)}
          </span>
          <CircleBtn onClick={() => snapTo(index + 1)} label="Next photo" disabled={n === 0}>
            <ChevronRightIcon size={18} />
          </CircleBtn>
        </div>
        {hint ? <p className="mt-2 text-center text-[11px] text-muted-foreground">{hint}</p> : null}
      </section>
    );
  }
);
DragStripCarousel.displayName = "DragStripCarousel";

export { DragStripCarousel };
