"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { mod } from "./carousel-shared";

export interface InfiniteMarqueeProps extends React.HTMLAttributes<HTMLElement> {
  /** Items repeated on the belt. */
  items: React.ReactNode[];
  /** Pixels per second. */
  speed?: number;
  /** Pause while hovered or focused. */
  pauseOnHover?: boolean;
  reverse?: boolean;
}

/** A steady infinite marquee that pauses on hover. Transform-only; the belt is duplicated once. */
const InfiniteMarquee = React.forwardRef<HTMLElement, InfiniteMarqueeProps>(
  ({ items, speed = 60, pauseOnHover = true, reverse = false, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [paused, setPaused] = React.useState(false);
    const [half, setHalf] = React.useState(1200);
    const track = React.useRef<HTMLDivElement>(null);
    const [offset, setOffset] = React.useState(0);
    const raf = React.useRef<number | null>(null);
    const last = React.useRef(0);

    React.useEffect(() => {
      const el = track.current;
      if (!el) return;
      const measure = () => setHalf(el.scrollWidth / 2 || 1200);
      measure();
      if (typeof ResizeObserver !== "undefined") {
        const ro = new ResizeObserver(measure);
        ro.observe(el);
        return () => ro.disconnect();
      }
    }, [items]);

    React.useEffect(() => {
      if (reduce || paused) return;
      const step = (t: number) => {
        if (last.current) {
          const dt = (t - last.current) / 1000;
          setOffset((o) => o + (reverse ? -speed : speed) * dt);
        }
        last.current = t;
        raf.current = requestAnimationFrame(step);
      };
      raf.current = requestAnimationFrame(step);
      return () => {
        if (raf.current) cancelAnimationFrame(raf.current);
        last.current = 0;
      };
    }, [reduce, paused, speed, reverse]);

    const belt = (
      <>
        {items.map((item, i) => (
          <span key={i} className="mx-6 inline-flex shrink-0 items-center">
            {item}
          </span>
        ))}
      </>
    );

    return (
      <section
        ref={ref}
        aria-label="Marquee"
        className={cn("overflow-hidden", className)}
        onPointerEnter={() => pauseOnHover && setPaused(true)}
        onPointerLeave={() => pauseOnHover && setPaused(false)}
        onFocus={() => pauseOnHover && setPaused(true)}
        onBlur={() => pauseOnHover && setPaused(false)}
        {...props}
      >
        <motion.div
          ref={track}
          className="flex w-max"
          animate={{ x: -mod(offset, half) }}
          transition={{ duration: 0 }}
        >
          <div className="flex shrink-0">{belt}</div>
          <div className="flex shrink-0" aria-hidden="true">{belt}</div>
        </motion.div>
      </section>
    );
  }
);
InfiniteMarquee.displayName = "InfiniteMarquee";

export { InfiniteMarquee };
