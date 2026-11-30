"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

const clamp = (n: number, a: number, b: number) => Math.min(b, Math.max(a, n));
const pad2 = (n: number) => String(n).padStart(2, "0");

export interface SnapScrollerItem {
  title: string;
  sub?: string;
  meta?: string;
  image?: React.ReactNode;
}

export interface SnapScrollerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  items: readonly SnapScrollerItem[];
  index?: number;
  defaultIndex?: number;
  onIndexChange?: (index: number) => void;
  "aria-label": string;
}

/** Scroll-snap carousel: native snap points, mouse drag, a live progress rail and dimmed neighbours. */
const SnapScroller = React.forwardRef<HTMLDivElement, SnapScrollerProps>(
  ({ items, index, defaultIndex = 0, onIndexChange, className, "aria-label": ariaLabel, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [inner, setInner] = React.useState(defaultIndex);
    const idx = clamp(index ?? inner, 0, items.length - 1);
    const [prog, setProg] = React.useState(0.12);
    const scroller = React.useRef<HTMLDivElement>(null);
    const drag = React.useRef<{ x: number; s: number } | null>(null);
    const setIdx = (n: number) => {
      const next = clamp(n, 0, items.length - 1);
      if (index === undefined) setInner(next);
      if (next !== idx) onIndexChange?.(next);
    };
    const step = () => {
      const el = scroller.current;
      if (!el || el.children.length < 2) return 1;
      const a = el.children[0] as HTMLElement;
      const b = el.children[1] as HTMLElement;
      return Math.max(1, b.offsetLeft - a.offsetLeft);
    };
    const go = (n: number) => {
      setIdx(n);
      scroller.current?.scrollTo?.({ left: clamp(n, 0, items.length - 1) * step(), behavior: reduce ? "auto" : "smooth" });
    };
    const onScroll = () => {
      const el = scroller.current;
      if (!el) return;
      setIdx(Math.round(el.scrollLeft / step()));
      setProg((el.scrollLeft + el.clientWidth * 0.76) / Math.max(1, el.scrollWidth));
    };
    return (
      <div ref={ref} className={cn("w-full max-w-lg", className)} {...props}>
        <div
          ref={scroller}
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label={ariaLabel}
          className="flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth rounded-xl pb-2 [scrollbar-width:none] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-scrollbar]:hidden"
          onScroll={onScroll}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") {
              e.preventDefault();
              go(idx + 1);
            } else if (e.key === "ArrowLeft") {
              e.preventDefault();
              go(idx - 1);
            } else if (e.key === "Home") {
              e.preventDefault();
              go(0);
            } else if (e.key === "End") {
              e.preventDefault();
              go(items.length - 1);
            }
          }}
          onPointerDown={(e) => {
            if (e.pointerType !== "mouse") return;
            drag.current = { x: e.clientX, s: scroller.current!.scrollLeft };
            scroller.current!.style.scrollSnapType = "none";
            scroller.current!.setPointerCapture(e.pointerId);
          }}
          onPointerMove={(e) => {
            if (drag.current) scroller.current!.scrollLeft = drag.current.s - (e.clientX - drag.current.x);
          }}
          onPointerUp={() => {
            if (!drag.current) return;
            drag.current = null;
            const el = scroller.current!;
            el.style.scrollSnapType = "";
            el.scrollTo?.({ left: Math.round(el.scrollLeft / step()) * step(), behavior: reduce ? "auto" : "smooth" });
          }}
        >
          {items.map((pl, i) => (
            <figure
              key={pl.title}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${items.length}`}
              className={cn(
                "w-[76%] flex-none snap-center overflow-hidden rounded-xl border border-border bg-card transition-opacity duration-300",
                i === idx ? "opacity-100" : "opacity-50"
              )}
            >
              <div className="aspect-[16/9] w-full bg-secondary [&>*]:h-full [&>*]:w-full [&>*]:object-cover">{pl.image}</div>
              <figcaption className="flex flex-col gap-0.5 p-3">
                <b className="text-sm font-semibold text-foreground">{pl.title}</b>
                {pl.sub && <span className="text-xs text-muted-foreground">{pl.sub}</span>}
                {pl.meta && <em className="text-xs not-italic tabular-nums text-muted-foreground">{pl.meta}</em>}
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-1 flex items-center gap-3">
          <div className="h-1 flex-1 overflow-hidden rounded-full bg-border" aria-hidden="true">
            <motion.i className="block h-full origin-left bg-primary" initial={false} animate={{ scaleX: clamp(prog, 0.02, 1) }} transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 300, damping: 34 }} />
          </div>
          <span className="text-xs tabular-nums text-muted-foreground">
            {pad2(idx + 1)} / {pad2(items.length)}
          </span>
          <button
            type="button"
            aria-label="Previous slide"
            disabled={idx === 0}
            onClick={() => go(idx - 1)}
            className="inline-flex size-11 items-center justify-center rounded-md border border-border text-foreground transition-colors hover:bg-secondary disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
          </button>
          <button
            type="button"
            aria-label="Next slide"
            disabled={idx === items.length - 1}
            onClick={() => go(idx + 1)}
            className="inline-flex size-11 items-center justify-center rounded-md border border-border text-foreground transition-colors hover:bg-secondary disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
          </button>
        </div>
      </div>
    );
  }
);
SnapScroller.displayName = "SnapScroller";

export { SnapScroller };
