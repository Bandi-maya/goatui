"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { SPRING, type CarouselSlide } from "./carousel-shared";

export interface CurtainRevealGalleryProps extends React.HTMLAttributes<HTMLElement> {
  /** Photos that wipe in as they scroll into view. */
  slides: readonly CarouselSlide[];
  /** Helper line under the grid; empty string hides it. */
  hint?: string;
}

/** Scroll-into-view clip wipe with a sheen. */
const CurtainRevealGallery = React.forwardRef<HTMLElement, CurtainRevealGalleryProps>(
  ({ slides, hint = "Each photo wipes in with a sheen as you scroll to it.", className, ...props }, ref) => {
    const reduce = useReducedMotion();

    return (
      <section
        ref={ref}
        className={cn("w-full max-w-3xl", className)}
        role="region"
        aria-roledescription="gallery"
        aria-label={props["aria-label"] ?? "Curtain reveal gallery"}
        {...props}
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {slides.map((ph, i) => (
            <figure key={i} className="relative m-0 overflow-hidden rounded-md border border-border bg-card shadow-sm">
              <div className="relative overflow-hidden">
                <motion.img
                  src={ph.src}
                  alt={ph.alt}
                  className="aspect-[3/2] w-full object-cover"
                  draggable={false}
                  initial={reduce ? false : { scale: 1.12 }}
                  whileInView={reduce ? undefined : { scale: 1 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ ...SPRING, delay: (i % 2) * 0.1 }}
                />
                {!reduce ? (
                  <motion.span
                    aria-hidden
                    className="absolute inset-0 bg-background"
                    initial={{ x: "0%" }}
                    whileInView={{ x: "101%" }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: (i % 2) * 0.1 }}
                  />
                ) : null}
                {!reduce ? (
                  <motion.span
                    aria-hidden
                    className="pointer-events-none absolute inset-y-0 w-16 bg-white/25"
                    initial={{ x: "-160%" }}
                    whileInView={{ x: "1600%" }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.9, delay: 0.2 + (i % 2) * 0.1, ease: "easeOut" }}
                  />
                ) : null}
              </div>
              <figcaption className="flex items-center justify-between px-3 py-2">
                <span className="text-xs font-semibold text-foreground">{ph.title ?? ph.alt}</span>
                {ph.tag ? <span className="text-[10px] uppercase tracking-wide text-muted-foreground">{ph.tag}</span> : null}
              </figcaption>
            </figure>
          ))}
        </div>
        {hint ? <p className="mt-2 text-center text-[11px] text-muted-foreground">{hint}</p> : null}
      </section>
    );
  }
);
CurtainRevealGallery.displayName = "CurtainRevealGallery";

export { CurtainRevealGallery };
