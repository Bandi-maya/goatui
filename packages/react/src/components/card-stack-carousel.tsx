"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion, type PanInfo } from "framer-motion";
import { cn } from "../lib/utils";
import {
  CircleBtn,
  XIcon,
  HeartIcon,
  DragHandleIcon,
  SOFT,
  type CarouselSlide,
} from "./carousel-shared";

export interface CardStackCarouselProps extends React.HTMLAttributes<HTMLElement> {
  /** Cards in the deck; cycles endlessly. */
  slides: readonly CarouselSlide[];
  /** Called with the dismissed slide and direction (-1 left, 1 right). */
  onSwipe?: (slide: CarouselSlide, direction: -1 | 1) => void;
}

/** Swipe the top card away; the deck cycles. */
const CardStackCarousel = React.forwardRef<HTMLElement, CardStackCarouselProps>(
  ({ slides, onSwipe, className, ...props }, ref) => {
    const [order, setOrder] = React.useState(() => slides.map((_, i) => i));
    const [gone, setGone] = React.useState(0);
    const [exiting, setExiting] = React.useState<{ s: CarouselSlide; dir: number; startX: number } | null>(null);
    const reduce = useReducedMotion();
    const visible = order.map((i) => slides[i]).filter(Boolean);

    const flyOut = React.useCallback(
      (dir: number, startX = 0) => {
        setExiting((cur) => {
          if (cur || visible.length === 0) return cur;
          setGone((g) => g + 1);
          return { s: visible[0], dir, startX };
        });
      },
      [visible]
    );

    return (
      <section
        ref={ref}
        className={cn("flex w-full max-w-sm flex-col items-center select-none", className)}
        role="region"
        aria-roledescription="carousel"
        aria-label={props["aria-label"] ?? "Card stack carousel"}
        {...props}
      >
        <div className="relative h-[340px] w-[260px] sm:h-[380px] sm:w-[300px]">
          {visible.slice(exiting ? 1 : 0, exiting ? 4 : 3).map((s, i) => (
            <motion.figure
              key={s.src + i}
              initial={false}
              animate={{ y: i * 12, scale: 1 - i * 0.05, x: 0, rotate: 0 }}
              transition={SOFT as never}
              style={{ zIndex: 10 - i }}
              drag={i === 0 && !exiting ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.8}
              onDragEnd={(_, info: PanInfo) => {
                if (Math.abs(info.offset.x) > 110 || Math.abs(info.velocity.x) > 600) {
                  flyOut(info.offset.x >= 0 ? 1 : -1, info.offset.x);
                }
              }}
              whileDrag={{ rotate: 4, cursor: "grabbing" }}
              className="absolute inset-0 cursor-grab overflow-hidden rounded-md border border-border bg-card shadow-lg"
            >
              <img
                src={s.src}
                alt={s.alt}
                draggable={false}
                className="h-full w-full object-cover"
                loading="lazy"
              />
              <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4 pt-10 bg-black/35">
                <div>
                  {s.title && <p className="text-sm font-semibold text-white">{s.title}</p>}
                  {s.tag && <p className="text-xs text-white/70">{s.tag}</p>}
                </div>
                {i === 0 && <DragHandleIcon size={18} className="text-white/60" />}
              </figcaption>
            </motion.figure>
          ))}
          <AnimatePresence
            onExitComplete={() => {
              setOrder((o) => (o.length > 1 ? [...o.slice(1), o[0]] : o));
              if (exiting) onSwipe?.(exiting.s, exiting.dir >= 0 ? 1 : -1);
              setExiting(null);
            }}
          >
            {exiting && (
              <motion.figure
                key={`exit-${gone}`}
                initial={{ x: exiting.startX, y: 0, scale: 1, opacity: 1, rotate: 0 }}
                animate={{
                  x: exiting.dir * 380,
                  rotate: exiting.dir * 14,
                  opacity: 0,
                  transition: { duration: reduce ? 0 : 0.3, ease: "easeIn" },
                }}
                style={{ zIndex: 20 }}
                className="pointer-events-none absolute inset-0 overflow-hidden rounded-md border border-border bg-card shadow-lg"
              >
                <img src={exiting.s.src} alt="" draggable={false} className="h-full w-full object-cover" />
              </motion.figure>
            )}
          </AnimatePresence>
        </div>
        <div className="mt-5 flex items-center gap-4">
          <CircleBtn label="Dismiss card" onClick={() => flyOut(-1)}>
            <XIcon />
          </CircleBtn>
          <span className="text-xs font-medium text-muted-foreground" aria-live="polite">
            {gone} swiped
          </span>
          <CircleBtn label="Keep card" onClick={() => flyOut(1)}>
            <HeartIcon />
          </CircleBtn>
        </div>
      </section>
    );
  }
);
CardStackCarousel.displayName = "CardStackCarousel";

export { CardStackCarousel };
