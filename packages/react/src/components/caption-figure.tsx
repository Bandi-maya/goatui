"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CaptionFigureProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  "aria-label": string;
  src: string;
  alt: string;
  caption?: string;
  credit?: string;
}

/** Figure with caption, credit and a tap-to-zoom state. */
const CaptionFigure = React.forwardRef<HTMLElement, CaptionFigureProps>(
  ({ className, "aria-label": ariaLabel, src, alt, caption, credit, ...props }, ref) => {
    const [zoomed, setZoomed] = React.useState(false);
    return (
      <figure ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
        <div className="mx-auto max-w-xl px-4 py-8 sm:px-6">
          <button
            type="button"
            aria-pressed={zoomed}
            aria-label={zoomed ? "Zoom out" : "Zoom in"}
            onClick={() => setZoomed(!zoomed)}
            className="block w-full overflow-hidden rounded-2xl border border-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <img
              src={src}
              alt={alt}
              className={cn(
                "w-full object-cover transition-transform duration-300 motion-reduce:transition-none",
                zoomed ? "scale-150 cursor-zoom-out" : "cursor-zoom-in"
              )}
            />
          </button>
          {(caption || credit) && (
            <figcaption className="mt-2 flex items-baseline justify-between gap-3 text-xs">
              {caption && <span className="min-w-0 flex-1 text-muted-foreground">{caption}</span>}
              {credit && <span className="shrink-0 text-muted-foreground/70">{credit}</span>}
            </figcaption>
          )}
        </div>
      </figure>
    );
  }
);
CaptionFigure.displayName = "CaptionFigure";

export { CaptionFigure };
