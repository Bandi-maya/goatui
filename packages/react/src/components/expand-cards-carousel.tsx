"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "../lib/utils";
import {
  CircleBtn,
  ChevronLeftIcon,
  ChevronRightIcon,
  XIcon,
  mod,
  noScrollBar,
  useT,
  type CarouselSlide,
} from "./carousel-shared";

export interface ExpandCardsCarouselProps extends React.HTMLAttributes<HTMLElement> {
  /** Cards in the strip; tapping one opens it in a dialog. */
  slides: readonly CarouselSlide[];
  /** Helper line under the strip; empty string hides it. */
  hint?: string;
}

/** Horizontal card strip; tapping a card springs it open in a dialog. */
const ExpandCardsCarousel = React.forwardRef<HTMLElement, ExpandCardsCarouselProps>(
  ({ slides, hint = "Scroll the strip, tap a card to open it.", className, ...props }, ref) => {
    const t = useT();
    const [open, setOpen] = React.useState<number | null>(null);
    const n = slides.length;

    React.useEffect(() => {
      const onKey = (e: KeyboardEvent) => {
        if (e.key === "Escape") setOpen(null);
      };
      window.addEventListener("keydown", onKey);
      return () => window.removeEventListener("keydown", onKey);
    }, []);

    const current = open !== null ? slides[open] : undefined;

    return (
      <section
        ref={ref}
        className={cn("w-full max-w-3xl select-none", className)}
        role="region"
        aria-roledescription="carousel"
        aria-label={props["aria-label"] ?? "Expanding cards carousel"}
        {...props}
      >
        <div className={cn("flex snap-x snap-mandatory gap-3 overflow-x-auto px-1 py-1", noScrollBar)}>
          {slides.map((s, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setOpen(i)}
              className="group w-40 shrink-0 snap-start overflow-hidden rounded-md border border-border bg-card text-left shadow-sm transition-shadow hover:shadow-md focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none sm:w-48"
              aria-haspopup="dialog"
            >
              <img src={s.src} alt="" className="h-28 w-full object-cover" draggable={false} />
              <span className="block p-3">
                <span className="block text-xs font-semibold text-foreground">{s.title ?? s.alt}</span>
                <span className="mt-0.5 block text-[10px] text-muted-foreground">
                  {s.tag ? `${s.tag} - tap to expand` : "tap to expand"}
                </span>
              </span>
            </button>
          ))}
        </div>
        <AnimatePresence>
          {open !== null && current ? (
            <motion.div
              className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 p-4 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setOpen(null)}
            >
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label={current.title ?? current.alt}
                className="w-full max-w-sm overflow-hidden rounded-md border border-border bg-card shadow-xl"
                initial={{ scale: 0.9, y: 24, opacity: 0 }}
                animate={{ scale: 1, y: 0, opacity: 1 }}
                exit={{ scale: 0.94, y: 12, opacity: 0 }}
                transition={t}
                onClick={(e) => e.stopPropagation()}
              >
                <img src={current.src} alt={current.alt} className="h-52 w-full object-cover" draggable={false} />
                <div className="flex items-center justify-between gap-2 p-4">
                  <div>
                    <p className="text-sm font-bold text-foreground">{current.title ?? current.alt}</p>
                    {current.tag ? <p className="text-xs text-muted-foreground">{current.tag} collection</p> : null}
                  </div>
                  <div className="flex items-center gap-2">
                    <CircleBtn onClick={() => setOpen((o) => (o === null ? null : mod(o - 1, n)))} label="Previous photo">
                      <ChevronLeftIcon size={18} />
                    </CircleBtn>
                    <CircleBtn onClick={() => setOpen((o) => (o === null ? null : mod(o + 1, n)))} label="Next photo">
                      <ChevronRightIcon size={18} />
                    </CircleBtn>
                    <CircleBtn onClick={() => setOpen(null)} label="Close">
                      <XIcon />
                    </CircleBtn>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ) : null}
        </AnimatePresence>
        {hint ? <p className="mt-2 text-center text-[11px] text-muted-foreground">{hint}</p> : null}
      </section>
    );
  }
);
ExpandCardsCarousel.displayName = "ExpandCardsCarousel";

export { ExpandCardsCarousel };
