"use client";

import * as React from "react";
import { MarqueeTrack } from "../lib/marquee";
import { cn } from "../lib/utils";

export interface DiagonalImageMarqueeProps extends React.HTMLAttributes<HTMLElement> {
  /** Frames shown in the two tilted rows. */
  images: readonly React.ReactNode[];
  /** Scroll speed in px/s of the first row; the second runs slightly slower. Default 55. */
  speed?: number;
  "aria-label": string;
}

/** A tilted band of shots drifting in opposite directions; hovering holds a row. */
const DiagonalImageMarquee = React.forwardRef<HTMLElement, DiagonalImageMarqueeProps>(
  ({ images, speed = 55, className, "aria-label": ariaLabel, ...props }, ref) => {
    const half = Math.ceil(images.length / 2);
    const rowA = images.slice(0, half);
    const rowB = images.length > 1 ? images.slice(half) : images;
    const frame = (nodes: readonly React.ReactNode[]) =>
      nodes.map((img, i) => (
        <span key={i} className="mx-1.5 block h-16 w-24 shrink-0 overflow-hidden rounded-md border border-border bg-secondary sm:h-20 sm:w-32 [&>*]:h-full [&>*]:w-full [&>*]:object-cover">
          {img}
        </span>
      ));
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full max-w-3xl select-none", className)} {...props}>
        <div className="overflow-hidden rounded-md border border-border bg-card py-7 shadow-sm sm:py-9">
          <div className="-rotate-3 space-y-3 sm:-rotate-6">
            <MarqueeTrack speed={speed} aria-hidden="true">{frame(rowA)}</MarqueeTrack>
            <MarqueeTrack speed={speed * 0.8} reverse aria-hidden="true">{frame(rowB)}</MarqueeTrack>
          </div>
        </div>
      </section>
    );
  }
);
DiagonalImageMarquee.displayName = "DiagonalImageMarquee";

export { DiagonalImageMarquee };
