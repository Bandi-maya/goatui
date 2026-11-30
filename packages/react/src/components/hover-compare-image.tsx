"use client";

import * as React from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface HoverCompareImageProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Image under the reveal (the "before" side). */
  beforeSrc: string;
  /** Image revealed toward the pointer (the "after" side). */
  afterSrc: string;
  /** Alt text for the before image. */
  beforeAlt?: string;
  /** Alt text for the after image. */
  afterAlt?: string;
  /** Aspect ratio class. */
  ratioClassName?: string;
}

/** Pointing across the frame sweeps the after image over the before one; a drag-free compare. */
const HoverCompareImage = React.forwardRef<HTMLDivElement, HoverCompareImageProps>(
  ({ beforeSrc, afterSrc, beforeAlt = "Before", afterAlt = "After", ratioClassName = "aspect-[4/3]", className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [pos, setPos] = React.useState(50);
    const [hovering, setHovering] = React.useState(false);

    const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      if (rect.width === 0) return;
      setPos(Math.min(100, Math.max(0, ((e.clientX - rect.left) / rect.width) * 100)));
    };

    const reveal = hovering ? pos : 50;
    return (
      <div
        ref={ref}
        className={cn("relative touch-none overflow-hidden rounded-lg", ratioClassName, className)}
        onPointerMove={onPointerMove}
        onPointerEnter={() => setHovering(true)}
        onPointerLeave={() => setHovering(false)}
        {...props}
      >
        <img src={beforeSrc} alt={beforeAlt} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        <div
          aria-hidden="true"
          className={cn("absolute inset-0", !reduce && "transition-[clip-path] duration-100 ease-out")}
          style={{ clipPath: `inset(0 ${100 - reveal}% 0 0)` }}
        >
          <img src={afterSrc} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-y-0 w-0.5 bg-background/80"
          style={{ left: `${reveal}%` }}
        />
        <span className="sr-only">{`${beforeAlt} compared with ${afterAlt}; move the pointer to reveal more or less of the after image.`}</span>
      </div>
    );
  }
);
HoverCompareImage.displayName = "HoverCompareImage";

export { HoverCompareImage };
