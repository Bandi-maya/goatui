"use client";

import * as React from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { cn } from "../lib/utils";
import { pad2, type CarouselSlide } from "./carousel-shared";

function StackCard({
  slide,
  i,
  n,
  progress,
  reduce,
}: {
  slide: CarouselSlide;
  i: number;
  n: number;
  progress: MotionValue<number>;
  reduce: boolean;
}) {
  const scale = useTransform(progress, [i / n, 1], [1, 1 - (n - 1 - i) * 0.05]);
  const dim = useTransform(progress, [i / n, Math.min(1, (i + 0.8) / n)], [0, i === n - 1 ? 0 : 0.35]);
  return (
    <div className="sticky" style={{ top: 12 + i * 14, marginBottom: i < n - 1 ? "36vh" : 0 }}>
      <motion.div
        style={reduce ? undefined : { scale }}
        className="origin-top overflow-hidden rounded-md border border-border bg-card shadow-md"
      >
        <div className="relative">
          <img src={slide.src} alt={slide.alt} className="h-52 w-full object-cover sm:h-72" draggable={false} />
          {!reduce ? <motion.div className="absolute inset-0 bg-black" style={{ opacity: dim }} aria-hidden /> : null}
        </div>
        <div className="flex items-center justify-between px-3 py-2">
          <span className="text-xs font-bold text-foreground">{slide.title ?? slide.alt}</span>
          <span className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
            {slide.tag ? `${slide.tag} · ` : ""}{pad2(i + 1)}/{pad2(n)}
          </span>
        </div>
      </motion.div>
    </div>
  );
}

export interface StickyStackGalleryProps extends React.HTMLAttributes<HTMLElement> {
  /** Photos that pin and stack as you scroll. */
  slides: readonly CarouselSlide[];
  /** Heading line; empty string hides it. */
  heading?: string;
  /** Helper line under the stack; empty string hides it. */
  hint?: string;
}

/** Scroll pins each photo; the stack recedes with a soft scale and dim. */
const StickyStackGallery = React.forwardRef<HTMLElement, StickyStackGalleryProps>(
  ({ slides, heading = "Scroll to stack the shots", hint = "Each photo pins while the next scrolls over it, receding with a soft scale and dim.", className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const innerRef = React.useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: innerRef, offset: ["start start", "end end"] });

    return (
      <section
        ref={ref}
        className={cn("w-full max-w-2xl select-none", className)}
        role="region"
        aria-roledescription="gallery"
        aria-label={props["aria-label"] ?? "Sticky stack gallery"}
        {...props}
      >
        {heading ? (
          <p className="mb-3 text-center text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">{heading}</p>
        ) : null}
        <div ref={innerRef} className="relative">
          {slides.map((p, i) => (
            <StackCard key={i} slide={p} i={i} n={slides.length} progress={scrollYProgress} reduce={!!reduce} />
          ))}
        </div>
        {hint ? <p className="mt-3 text-center text-[11px] text-muted-foreground">{hint}</p> : null}
      </section>
    );
  }
);
StickyStackGallery.displayName = "StickyStackGallery";

export { StickyStackGallery };
