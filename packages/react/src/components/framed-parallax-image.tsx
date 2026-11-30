"use client";

import * as React from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { cn } from "../lib/utils";

export interface FramedParallaxImageProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Image source. */
  src: string;
  /** Alt text. */
  alt: string;
  /** How far the image drifts inside the frame, in percent of its height. */
  drift?: number;
  /** Aspect ratio class for the frame. */
  ratioClassName?: string;
}

/** An oversized image drifts inside a fixed frame as the page scrolls past it. */
const FramedParallaxImage = React.forwardRef<HTMLDivElement, FramedParallaxImageProps>(
  ({ src, alt, drift = 12, ratioClassName = "aspect-[4/3]", className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const innerRef = React.useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: innerRef, offset: ["start end", "end start"] });
    const y = useTransform(scrollYProgress, [0, 1], [`-${drift}%`, `${drift}%`]);
    return (
      <div ref={ref} className={cn("relative overflow-hidden rounded-lg", ratioClassName, className)} {...props}>
        <div ref={innerRef} className="absolute inset-0">
          <motion.img
            src={src}
            alt={alt}
            loading="lazy"
            className="absolute left-0 top-0 w-full object-cover"
            style={{ height: `${100 + drift * 2}%`, y: reduce ? 0 : y }}
          />
        </div>
      </div>
    );
  }
);
FramedParallaxImage.displayName = "FramedParallaxImage";

export { FramedParallaxImage };
