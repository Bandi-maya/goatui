"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  XIcon,
  ZoomIcon,
  SPRING,
  mod,
  type CarouselSlide,
} from "./carousel-shared";

export interface LightboxGalleryProps extends React.HTMLAttributes<HTMLElement> {
  /** Photos shown in the grid and the lightbox. */
  slides: readonly CarouselSlide[];
  /** Called when the lightbox opens (index) or closes (null). */
  onOpenChange?: (index: number | null) => void;
}

/** Grid plus a keyboard-driven lightbox (Esc close, arrows step). */
const LightboxGallery = React.forwardRef<HTMLElement, LightboxGalleryProps>(
  ({ slides, onOpenChange, className, ...props }, ref) => {
    const [open, setOpenState] = React.useState<number | null>(null);
    const reduce = useReducedMotion();
    const n = slides.length;

    const setOpen = (v: number | null) => {
      setOpenState(v);
      onOpenChange?.(v);
    };
    const close = React.useCallback(() => setOpen(null), []);
    const step = React.useCallback(
      (d: number) => setOpenState((o) => (o === null ? o : mod(o + d, n))),
      [n]
    );

    React.useEffect(() => {
      if (open === null) return;
      const fn = (e: KeyboardEvent) => {
        if (e.key === "Escape") close();
        if (e.key === "ArrowLeft") step(-1);
        if (e.key === "ArrowRight") step(1);
      };
      window.addEventListener("keydown", fn);
      document.body.style.overflow = "hidden";
      return () => {
        window.removeEventListener("keydown", fn);
        document.body.style.overflow = "";
      };
    }, [open, close, step]);

    const current = open !== null ? slides[open] : undefined;

    return (
      <section
        ref={ref}
        className={cn("w-full max-w-3xl select-none", className)}
        role="region"
        aria-roledescription="gallery"
        aria-label={props["aria-label"] ?? "Gallery with lightbox"}
        {...props}
      >
        <div className="grid grid-cols-3 gap-2 sm:gap-3">
          {slides.map((p, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setOpen(i)}
              aria-label={`Open ${p.title ?? p.alt} in lightbox`}
              className="group relative overflow-hidden rounded-md border border-border focus-visible:outline-2 focus-visible:outline-primary"
            >
              <img
                src={p.src}
                alt={p.alt}
                loading="lazy"
                className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors group-hover:bg-black/30">
                <ZoomIcon size={22} className="text-white opacity-0 transition-opacity group-hover:opacity-100" />
              </span>
            </button>
          ))}
        </div>

        <AnimatePresence>
          {open !== null && current ? (
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={`${current.title ?? current.alt}, image ${open + 1} of ${n}`}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduce ? 0 : 0.2 }}
              onClick={close}
            >
              <button
                type="button"
                aria-label="Close lightbox"
                onClick={close}
                className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white transition-colors hover:bg-black/60 focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:outline-none"
              >
                <XIcon size={17} strokeWidth={2} />
              </button>
              <button
                type="button"
                aria-label="Previous image"
                onClick={(e) => {
                  e.stopPropagation();
                  step(-1);
                }}
                className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white transition-colors hover:bg-black/60 focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:outline-none sm:left-6"
              >
                <ChevronLeftIcon size={18} strokeWidth={2} />
              </button>
              <motion.figure
                key={open}
                initial={{ opacity: 0, scale: reduce ? 1 : 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={SPRING}
                onClick={(e) => e.stopPropagation()}
                className="m-0 max-w-3xl"
              >
                <img
                  src={current.src}
                  alt={current.alt}
                  className="max-h-[74vh] w-auto rounded-md object-contain shadow-2xl"
                />
                <figcaption className="mt-3 flex items-center justify-between text-sm">
                  <span className="font-semibold text-white">{current.title ?? current.alt}</span>
                  <span className="tabular-nums text-white/60">
                    {open + 1} / {n}
                  </span>
                </figcaption>
              </motion.figure>
              <button
                type="button"
                aria-label="Next image"
                onClick={(e) => {
                  e.stopPropagation();
                  step(1);
                }}
                className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white transition-colors hover:bg-black/60 focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:outline-none sm:right-6"
              >
                <ChevronRightIcon size={18} strokeWidth={2} />
              </button>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </section>
    );
  }
);
LightboxGallery.displayName = "LightboxGallery";

export { LightboxGallery };
