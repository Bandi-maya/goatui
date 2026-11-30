"use client";

import * as React from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface ClipWipeImageProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Image source. */
  src: string;
  /** Alt text. */
  alt: string;
  /** Seconds the wipe takes. */
  duration?: number;
  /** Wipe direction. */
  direction?: "left" | "right" | "up" | "down";
  /** Aspect ratio class, e.g. "aspect-video". */
  ratioClassName?: string;
}

const HIDDEN: Record<string, string> = {
  left: "inset(0 100% 0 0)",
  right: "inset(0 0 0 100%)",
  up: "inset(100% 0 0 0)",
  down: "inset(0 0 100% 0)",
};

/** An image wipes into view behind a moving clip when it enters the viewport. */
const ClipWipeImage = React.forwardRef<HTMLDivElement, ClipWipeImageProps>(
  ({ src, alt, duration = 0.8, direction = "left", ratioClassName = "aspect-[4/3]", className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const innerRef = React.useRef<HTMLDivElement>(null);
    const inView = useInView(innerRef, { once: true, margin: "-10% 0px" });
    return (
      <div ref={ref} className={cn("relative overflow-hidden rounded-lg", ratioClassName, className)} {...props}>
        <motion.div
          ref={innerRef}
          className="absolute inset-0"
          initial={reduce ? false : { clipPath: HIDDEN[direction] }}
          animate={inView || reduce ? { clipPath: "inset(0 0% 0 0)" } : { clipPath: HIDDEN[direction] }}
          transition={{ duration: reduce ? 0 : duration, ease: "easeOut" }}
        >
          <img src={src} alt={alt} className="h-full w-full object-cover" loading="lazy" />
        </motion.div>
      </div>
    );
  }
);
ClipWipeImage.displayName = "ClipWipeImage";

export { ClipWipeImage };
