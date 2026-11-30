"use client";

import * as React from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { cn } from "../lib/utils";
import { ChevronRightIcon, type CarouselSlide } from "./carousel-shared";

export interface CursorRevealGalleryProps extends React.HTMLAttributes<HTMLElement> {
  /** Rows in the list; hovering reveals a cursor-following preview. */
  slides: readonly CarouselSlide[];
}

/** Project list with a cursor-following preview; inline reveal on touch / small screens. */
const CursorRevealGallery = React.forwardRef<HTMLElement, CursorRevealGalleryProps>(
  ({ slides, className, ...props }, ref) => {
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const sx = useSpring(x, { stiffness: 250, damping: 25 });
    const sy = useSpring(y, { stiffness: 250, damping: 25 });
    const [active, setActive] = React.useState<number | null>(null);
    const reduce = useReducedMotion();

    return (
      <section
        ref={ref}
        className={cn("relative w-full max-w-2xl select-none", className)}
        role="region"
        aria-roledescription="gallery"
        aria-label={props["aria-label"] ?? "Project list with cursor preview"}
        onPointerMove={(e) => {
          if (e.pointerType === "touch") return;
          const r = e.currentTarget.getBoundingClientRect();
          x.set(e.clientX - r.left);
          y.set(e.clientY - r.top);
        }}
        onPointerLeave={() => setActive(null)}
        {...props}
      >
        <ul className="divide-y divide-border rounded-md border border-border bg-card shadow-sm">
          {slides.map((p, i) => (
            <li key={i}>
              <button
                type="button"
                onPointerEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(active === i ? null : i)}
                className="flex w-full items-center justify-between gap-3 p-4 text-left transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none sm:p-5"
              >
                <span className="min-w-0">
                  <span className="block truncate text-sm font-bold text-foreground sm:text-base">{p.title ?? p.alt}</span>
                  {p.tag ? <span className="block text-xs text-muted-foreground">{p.tag}</span> : null}
                </span>
                <ChevronRightIcon
                  size={16}
                  className={cn(
                    "shrink-0 text-muted-foreground transition-transform",
                    active === i && "translate-x-1 text-primary"
                  )}
                />
              </button>
              {active === i ? (
                <img src={p.src} alt={p.alt} className="aspect-[16/9] w-full object-cover sm:hidden" />
              ) : null}
            </li>
          ))}
        </ul>
        <AnimatePresence>
          {active !== null && !reduce && slides[active] ? (
            <motion.img
              key={active}
              src={slides[active].src}
              alt=""
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.18 }}
              style={{ left: sx, top: sy }}
              className="pointer-events-none absolute z-10 hidden w-44 -translate-x-1/2 -translate-y-[110%] rounded-md border border-border object-cover shadow-xl sm:block"
            />
          ) : null}
        </AnimatePresence>
      </section>
    );
  }
);
CursorRevealGallery.displayName = "CursorRevealGallery";

export { CursorRevealGallery };
