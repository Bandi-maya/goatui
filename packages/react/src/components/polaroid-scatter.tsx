"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "../lib/utils";
import { MoveIcon, type CarouselSlide } from "./carousel-shared";

export interface PolaroidSpot {
  /** CSS left offset, e.g. "-6%". */
  x: string;
  /** CSS top offset, e.g. "4%". */
  y: string;
  /** Resting rotation in degrees. */
  r: number;
}

const DEFAULT_SPOTS: readonly PolaroidSpot[] = [
  { x: "-6%", y: "4%", r: -7 },
  { x: "34%", y: "0%", r: 4 },
  { x: "62%", y: "10%", r: -3 },
  { x: "14%", y: "42%", r: 6 },
  { x: "48%", y: "38%", r: -5 },
];

export interface PolaroidScatterProps extends React.HTMLAttributes<HTMLElement> {
  /** Photos scattered as polaroids (five work best with the default spots). */
  slides: readonly CarouselSlide[];
  /** Resting positions per polaroid; extras wrap. */
  spots?: readonly PolaroidSpot[];
  /** Hint line in the corner; empty string hides it. */
  hint?: string;
}

/** Draggable polaroids; the touched one comes to the front. */
const PolaroidScatter = React.forwardRef<HTMLElement, PolaroidScatterProps>(
  ({ slides, spots = DEFAULT_SPOTS, hint = "Drag them around", className, ...props }, ref) => {
    const [order, setOrder] = React.useState<number[]>(() => slides.map((_, i) => i));
    const front = (i: number) => setOrder((o) => [...o.filter((s) => s !== i), i]);

    return (
      <section
        ref={ref}
        className={cn("w-full max-w-2xl select-none", className)}
        role="region"
        aria-roledescription="gallery"
        aria-label={props["aria-label"] ?? "Polaroid scatter"}
        {...props}
      >
        <div className="relative h-[320px] overflow-hidden rounded-md border border-dashed border-border bg-muted/40 sm:h-[360px]">
          {slides.map((p, i) => {
            const spot = spots[i % spots.length];
            return (
              <motion.figure
                key={i}
                drag
                dragMomentum={false}
                onPointerDown={() => front(i)}
                whileDrag={{ scale: 1.05, rotate: 0 }}
                initial={{ rotate: spot.r }}
                style={{ left: spot.x, top: spot.y, zIndex: order.indexOf(i) + 1 }}
                className="absolute m-0 w-32 cursor-grab rounded-lg border border-border bg-card p-2 pb-6 shadow-md active:cursor-grabbing sm:w-36"
              >
                <img src={p.src} alt={p.alt} draggable={false} className="aspect-square w-full rounded-md object-cover" />
                <figcaption className="mt-1.5 truncate text-center text-[11px] font-medium text-muted-foreground">
                  {p.title ?? p.alt}
                </figcaption>
              </motion.figure>
            );
          })}
          {hint ? (
            <p className="pointer-events-none absolute bottom-2.5 right-3 flex items-center gap-1 text-[11px] text-muted-foreground">
              <MoveIcon size={12} /> {hint}
            </p>
          ) : null}
        </div>
      </section>
    );
  }
);
PolaroidScatter.displayName = "PolaroidScatter";

export { PolaroidScatter };
