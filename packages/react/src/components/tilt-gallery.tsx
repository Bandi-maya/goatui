"use client";

import * as React from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { cn } from "../lib/utils";
import type { CarouselSlide } from "./carousel-shared";

export interface TiltGalleryProps extends React.HTMLAttributes<HTMLElement> {
  /** Photos shown as tilting cards. */
  slides: readonly CarouselSlide[];
  /** Max tilt in degrees. */
  maxTilt?: number;
}

function TiltCard({ slide, maxTilt }: { slide: CarouselSlide; maxTilt: number }) {
  const reduce = useReducedMotion();
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 260, damping: 22 });
  const sry = useSpring(ry, { stiffness: 260, damping: 22 });
  const glareX = useTransform(sry, [-10, 10], [25, 75]);
  const glareY = useTransform(srx, [-10, 10], [75, 25]);
  const glare = useTransform([glareX, glareY], ([gx, gy]: number[]) =>
    `rgba(255,255,255,0.22)`
  );

  return (
    <motion.figure
      className="relative m-0 overflow-hidden rounded-md border border-border bg-card shadow-sm [transform-style:preserve-3d]"
      style={{ rotateX: srx, rotateY: sry }}
      onPointerMove={(e) => {
        if (reduce || e.pointerType === "touch") return;
        const r = e.currentTarget.getBoundingClientRect();
        ry.set(((e.clientX - r.left) / r.width - 0.5) * maxTilt);
        rx.set(-((e.clientY - r.top) / r.height - 0.5) * maxTilt);
      }}
      onPointerLeave={() => {
        rx.set(0);
        ry.set(0);
      }}
    >
      <img src={slide.src} alt={slide.alt} loading="lazy" draggable={false} className="aspect-[7/5] w-full object-cover" />
      <motion.div className="pointer-events-none absolute inset-0" style={{ background: glare }} />
      <figcaption className="flex items-center justify-between p-3">
        <span className="truncate text-sm font-semibold text-foreground">{slide.title ?? slide.alt}</span>
        {slide.tag ? (
          <span className="rounded-full bg-secondary px-2 py-0.5 text-[10px] font-medium text-secondary-foreground">{slide.tag}</span>
        ) : null}
      </figcaption>
    </motion.figure>
  );
}

/** Pointer-tracked 3D tilt cards with a moving glare. */
const TiltGallery = React.forwardRef<HTMLElement, TiltGalleryProps>(
  ({ slides, maxTilt = 14, className, ...props }, ref) => {
    return (
      <section
        ref={ref}
        className={cn("w-full max-w-3xl select-none [perspective:900px]", className)}
        role="region"
        aria-roledescription="gallery"
        aria-label={props["aria-label"] ?? "Tilt gallery"}
        {...props}
      >
        <div className="grid gap-4 sm:grid-cols-2">
          {slides.map((s, i) => (
            <TiltCard key={i} slide={s} maxTilt={maxTilt} />
          ))}
        </div>
      </section>
    );
  }
);
TiltGallery.displayName = "TiltGallery";

export { TiltGallery };
