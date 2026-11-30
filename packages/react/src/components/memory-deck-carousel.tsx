"use client";

import * as React from "react";
import { motion, useReducedMotion, type PanInfo } from "framer-motion";
import { cn } from "../lib/utils";
import {
  CircleBtn,
  ChevronLeftIcon,
  ChevronRightIcon,
  Dots,
  useT,
  type CarouselSlide,
} from "./carousel-shared";

export interface MemoryDeckCarouselProps extends React.HTMLAttributes<HTMLElement> {
  /** Photos in the deck. */
  slides: readonly CarouselSlide[];
  /** Called with the new top card's original index whenever the order changes. */
  onTopChange?: (index: number) => void;
  /** Helper line under the controls; empty string hides it. */
  hint?: string;
}

/** Fanned deck; drag the top card aside to shuffle it to the back. */
const MemoryDeckCarousel = React.forwardRef<HTMLElement, MemoryDeckCarouselProps>(
  ({ slides, onTopChange, hint = "Drag the top card aside to shuffle the deck.", className, ...props }, ref) => {
    const t = useT();
    const reduce = useReducedMotion();
    const [order, setOrder] = React.useState<number[]>(() => slides.map((_, i) => i));
    const top = order[0] ?? 0;
    const n = slides.length;

    const cycle = (d: number) => {
      setOrder((o) => {
        if (o.length === 0) return o;
        const next = d > 0 ? [...o.slice(1), o[0]] : [o[o.length - 1], ...o.slice(0, o.length - 1)];
        if (next[0] !== o[0]) onTopChange?.(next[0]);
        return next;
      });
    };

    return (
      <section
        ref={ref}
        className={cn("w-full max-w-3xl select-none", className)}
        role="region"
        aria-roledescription="carousel"
        aria-label={props["aria-label"] ?? "Memory deck carousel"}
        {...props}
      >
        <div className="relative mx-auto h-72 w-full max-w-xs">
          {order.map((ci, pos) => {
            const s = slides[ci];
            if (!s) return null;
            const isTop = pos === 0;
            return (
              <motion.figure
                key={ci}
                className="absolute inset-x-4 top-4 overflow-hidden rounded-md border border-border bg-card shadow-md"
                style={{ zIndex: n - pos, cursor: isTop ? "grab" : "default" }}
                initial={false}
                animate={{
                  rotate: reduce ? 0 : (pos - 1.2) * 5,
                  x: pos * 8 - 8,
                  y: pos * 7,
                  scale: 1 - pos * 0.045,
                }}
                transition={t}
                drag={isTop && !reduce ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.7}
                onDragEnd={(_e, info: PanInfo) => {
                  if (info.offset.x < -70 || info.velocity.x < -450) cycle(1);
                  else if (info.offset.x > 70 || info.velocity.x > 450) cycle(-1);
                }}
              >
                <img src={s.src} alt={isTop ? s.alt : ""} className="h-44 w-full object-cover" draggable={false} />
                <figcaption className="flex items-center justify-between p-3">
                  <span className="text-xs font-semibold text-foreground">{s.title ?? s.alt}</span>
                  <span className="text-[10px] text-muted-foreground">{pos === 0 ? "top of deck" : `card ${pos + 1}`}</span>
                </figcaption>
              </motion.figure>
            );
          })}
        </div>
        <div className="mt-3 flex items-center justify-center gap-3">
          <CircleBtn onClick={() => cycle(-1)} label="Previous photo" disabled={n === 0}>
            <ChevronLeftIcon size={18} />
          </CircleBtn>
          <Dots
            count={n}
            index={top}
            onPick={(i) =>
              setOrder((o) => {
                const at = o.indexOf(i);
                if (at < 0) return o;
                const next = [...o.slice(at), ...o.slice(0, at)];
                if (next[0] !== o[0]) onTopChange?.(next[0]);
                return next;
              })
            }
          />
          <CircleBtn onClick={() => cycle(1)} label="Next photo" disabled={n === 0}>
            <ChevronRightIcon size={18} />
          </CircleBtn>
        </div>
        {hint ? <p className="mt-2 text-center text-[11px] text-muted-foreground">{hint}</p> : null}
      </section>
    );
  }
);
MemoryDeckCarousel.displayName = "MemoryDeckCarousel";

export { MemoryDeckCarousel };
