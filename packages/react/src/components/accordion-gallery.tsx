"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { SPRING, pad2, type CarouselSlide } from "./carousel-shared";

export interface AccordionGalleryProps extends React.HTMLAttributes<HTMLElement> {
  /** Photos with accordion rows; picking a row swaps the large photo. */
  slides: readonly CarouselSlide[];
  /** Body line for the open row; receives the slide. */
  renderNote?: (slide: CarouselSlide) => React.ReactNode;
  /** Milliseconds between auto-opens. */
  interval?: number;
  /** Called when the open row changes. */
  onIndexChange?: (index: number) => void;
  /** Helper line under the gallery; empty string hides it. */
  hint?: string;
}

/** Numbered rows swap the large photo; rows auto-open, hover holds one. */
const AccordionGallery = React.forwardRef<HTMLElement, AccordionGalleryProps>(
  (
    {
      slides,
      renderNote,
      interval = 3500,
      onIndexChange,
      hint = "Rows auto-open every few seconds; hover to hold one.",
      className,
      ...props
    },
    ref
  ) => {
    const reduce = useReducedMotion();
    const [open, setOpen] = React.useState(0);
    const [hold, setHold] = React.useState(false);
    const n = slides.length;

    const pick = (i: number) => {
      setOpen((o) => {
        if (i !== o) onIndexChange?.(i);
        return i;
      });
    };

    React.useEffect(() => {
      if (reduce || hold || n === 0) return;
      const id = setInterval(() => {
        setOpen((o) => {
          const v = (o + 1) % n;
          if (v !== o) onIndexChange?.(v);
          return v;
        });
      }, interval);
      return () => clearInterval(id);
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [reduce, hold, n, interval]);

    const cur = n > 0 ? slides[Math.min(open, n - 1)] : undefined;

    return (
      <section
        ref={ref}
        className={cn("w-full max-w-3xl select-none", className)}
        role="region"
        aria-roledescription="gallery"
        aria-label={props["aria-label"] ?? "Accordion gallery"}
        onMouseEnter={() => setHold(true)}
        onMouseLeave={() => setHold(false)}
        {...props}
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="order-2 sm:order-1">
            {slides.map((ph, i) => {
              const isOpen = i === open;
              return (
                <div key={i} className="border-b border-border">
                  <button
                    type="button"
                    onClick={() => pick(i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center gap-3 py-3 text-left focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                  >
                    <span className={cn("text-[11px] font-bold tabular-nums", isOpen ? "text-primary" : "text-muted-foreground")}>
                      {pad2(i + 1)}
                    </span>
                    <span className={cn("flex-1 text-sm font-semibold", isOpen ? "text-foreground" : "text-muted-foreground")}>
                      {ph.title ?? ph.alt}
                    </span>
                    {ph.tag ? (
                      <span className="rounded-md bg-muted px-1.5 py-0.5 text-[9px] font-medium text-muted-foreground">{ph.tag}</span>
                    ) : null}
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.p
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={reduce ? { duration: 0 } : SPRING}
                        className="overflow-hidden pl-8 pr-2 text-xs leading-relaxed text-muted-foreground"
                      >
                        <span className="block pb-3">
                          {renderNote
                            ? renderNote(ph)
                            : `Shot on a slow morning walk${ph.tag ? `. Part of the ${ph.tag.toLowerCase()} set` : ""} - tap any row to bring its photo forward.`}
                        </span>
                      </motion.p>
                    ) : null}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
          <div className="relative order-1 h-52 overflow-hidden rounded-md border border-border bg-card sm:order-2 sm:h-auto sm:min-h-[320px]">
            {cur ? (
              <AnimatePresence mode="wait" initial={false}>
                <motion.img
                  key={cur.src}
                  src={cur.src}
                  alt={cur.alt}
                  className="absolute inset-0 h-full w-full object-cover"
                  initial={{ opacity: 0, scale: reduce ? 1 : 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  draggable={false}
                />
              </AnimatePresence>
            ) : null}
            {cur?.title ? (
              <span className="absolute bottom-2 left-2 rounded-md bg-background/80 px-2 py-0.5 text-[10px] font-semibold text-foreground">
                {cur.title}
              </span>
            ) : null}
          </div>
        </div>
        {hint ? <p className="mt-2 text-center text-[11px] text-muted-foreground">{hint}</p> : null}
      </section>
    );
  }
);
AccordionGallery.displayName = "AccordionGallery";

export { AccordionGallery };
