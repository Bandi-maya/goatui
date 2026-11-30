"use client";

import * as React from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface HoverDimGridItem {
  /** Image source. */
  src: string;
  /** Alt text. */
  alt: string;
  /** Optional caption under the tile. */
  caption?: string;
}

export interface HoverDimGridProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Tiles in the grid. */
  items: HoverDimGridItem[];
  /** Grid column classes. */
  columnsClassName?: string;
}

/** Hovering or focusing one tile dims its siblings, pulling focus to it. */
const HoverDimGrid = React.forwardRef<HTMLDivElement, HoverDimGridProps>(
  ({ items, columnsClassName = "grid-cols-2 sm:grid-cols-3", className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [active, setActive] = React.useState<number | null>(null);
    return (
      <div ref={ref} className={cn("grid gap-3", columnsClassName, className)} {...props}>
        {items.map((item, i) => {
          const dimmed = active !== null && active !== i;
          return (
            <figure
              key={i}
              tabIndex={0}
              className={cn(
                "m-0 cursor-default overflow-hidden rounded-lg outline-none",
                !reduce && "transition-opacity duration-300",
                dimmed && "opacity-40"
              )}
              data-dimmed={dimmed}
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
            >
              <img src={item.src} alt={item.alt} loading="lazy" className="aspect-square w-full object-cover" />
              {item.caption ? (
                <figcaption className="mt-1 text-xs text-muted-foreground">{item.caption}</figcaption>
              ) : null}
            </figure>
          );
        })}
      </div>
    );
  }
);
HoverDimGrid.displayName = "HoverDimGrid";

export { HoverDimGrid };
