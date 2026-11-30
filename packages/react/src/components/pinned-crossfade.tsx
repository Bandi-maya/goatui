"use client";

import * as React from "react";
import { motion, useReducedMotion, useScroll, useMotionValueEvent } from "framer-motion";
import { cn } from "../lib/utils";

export interface PinnedCrossfadeProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Slides crossfaded inside the pinned frame. */
  slides: { src: string; alt: string; caption?: string }[];
  /** Tall scroll space driving the fade, in vh. */
  trackHeightVh?: number;
}

/** A full-bleed pinned frame that crossfades between images as you scroll through it. */
const PinnedCrossfade = React.forwardRef<HTMLDivElement, PinnedCrossfadeProps>(
  ({ slides, trackHeightVh = 300, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const trackRef = React.useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start start", "end end"] });
    const [index, setIndex] = React.useState(0);
    useMotionValueEvent(scrollYProgress, "change", (v) => {
      setIndex(Math.min(slides.length - 1, Math.max(0, Math.floor(v * slides.length))));
    });
    const current = reduce ? 0 : index;
    const slide = slides[current];
    return (
      <div ref={ref} className={cn("relative", className)} {...props}>
        <div ref={trackRef} style={{ height: reduce ? "auto" : `${trackHeightVh}vh` }}>
          <div className={cn("relative overflow-hidden", !reduce && "sticky top-0 h-screen")}>
            {slides.map((s, i) => (
              <motion.img
                key={i}
                src={s.src}
                alt={i === current ? s.alt : ""}
                aria-hidden={i !== current}
                className="absolute inset-0 h-full w-full object-cover"
                initial={false}
                animate={{ opacity: i === current ? 1 : 0 }}
                transition={{ duration: reduce ? 0 : 0.5, ease: "easeOut" }}
              />
            ))}
            {slide?.caption ? (
              <p className="absolute bottom-6 left-1/2 -translate-x-1/2 rounded-md bg-background/85 px-4 py-2 text-sm text-foreground">
                {slide.caption}
              </p>
            ) : null}
          </div>
        </div>
      </div>
    );
  }
);
PinnedCrossfade.displayName = "PinnedCrossfade";

export { PinnedCrossfade };
