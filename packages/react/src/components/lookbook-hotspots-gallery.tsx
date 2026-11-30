"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { SPRING } from "./carousel-shared";

export interface HotspotItem {
  /** Position, percent across the photo. */
  x: number;
  /** Position, percent down the photo. */
  y: number;
  /** Item name in the tag. */
  item: string;
  /** Price or detail line in the tag. */
  price?: string;
}

export interface LookbookHotspotsGalleryProps extends React.HTMLAttributes<HTMLElement> {
  /** The editorial photo. */
  src: string;
  /** Alt text for the photo. */
  alt: string;
  /** Tagged pieces on the photo. */
  hotspots: readonly HotspotItem[];
  /** Header title, e.g. "Look 03 · Monsoon layers". */
  title?: string;
  /** Header subtitle; defaults to "<n> pieces tagged · hover the dots". */
  subtitle?: string;
  /** Credit line under the photo; empty string hides it. */
  credit?: string;
  /** Called when the active hotspot changes (null when none). */
  onActiveChange?: (index: number | null) => void;
}

/** Tagged pieces on an editorial photo; hover or tap the dots. */
const LookbookHotspotsGallery = React.forwardRef<HTMLElement, LookbookHotspotsGalleryProps>(
  (
    { src, alt, hotspots, title, subtitle, credit, onActiveChange, className, ...props },
    ref
  ) => {
    const reduce = useReducedMotion();
    const [active, setActive] = React.useState<number | null>(null);

    const activate = (i: number | null) =>
      setActive((a) => {
        if (i !== a) onActiveChange?.(i);
        return i;
      });
    const clear = (i: number) =>
      setActive((a) => {
        if (a !== i) return a;
        onActiveChange?.(null);
        return null;
      });

    return (
      <section
        ref={ref}
        className={cn("w-full max-w-xl select-none", className)}
        role="region"
        aria-roledescription="gallery"
        aria-label={props["aria-label"] ?? "Lookbook with tagged pieces"}
        {...props}
      >
        {title || subtitle !== "" ? (
          <div className="mb-3 flex items-end justify-between gap-3">
            <div className="min-w-0">
              {title ? <h3 className="text-sm font-bold text-foreground">{title}</h3> : null}
              <p className="mt-0.5 text-[11px] text-muted-foreground">
                {subtitle ?? `${hotspots.length} pieces tagged · hover the dots`}
              </p>
            </div>
          </div>
        ) : null}
        <figure className="relative mx-auto w-full max-w-md overflow-hidden rounded-md border border-border bg-card shadow-sm">
          <img src={src} alt={alt} loading="lazy" className="block aspect-[4/5] w-full object-cover" />
          {hotspots.map((it, i) => (
            <span key={`${it.item}-${i}`} className="absolute" style={{ left: `${it.x}%`, top: `${it.y}%` }}>
              <button
                type="button"
                aria-label={it.price ? `${it.item}, ${it.price}` : it.item}
                onMouseEnter={() => activate(i)}
                onMouseLeave={() => clear(i)}
                onFocus={() => activate(i)}
                onBlur={() => clear(i)}
                onClick={() =>
                  setActive((a) => {
                    const next = a === i ? null : i;
                    if (next !== a) onActiveChange?.(next);
                    return next;
                  })
                }
                className="absolute flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background/90 shadow-sm transition-transform hover:scale-110 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              </button>
              <motion.span
                initial={false}
                animate={active === i ? { opacity: 1, y: 0, x: "-50%" } : { opacity: 0, y: 4, x: "-50%" }}
                transition={reduce ? { duration: 0 } : SPRING}
                className="pointer-events-none absolute z-10 w-max max-w-[10rem] rounded-md border border-border bg-card px-2.5 py-1.5 text-left shadow-md"
                style={{ bottom: "100%", marginBottom: 8, left: "50%" }}
              >
                <span className="block text-[11px] font-semibold text-foreground">{it.item}</span>
                {it.price ? <span className="block text-[10px] font-medium text-muted-foreground">{it.price}</span> : null}
              </motion.span>
            </span>
          ))}
        </figure>
        {credit ? <p className="mt-2 text-center text-[10px] text-muted-foreground">{credit}</p> : null}
      </section>
    );
  }
);
LookbookHotspotsGallery.displayName = "LookbookHotspotsGallery";

export { LookbookHotspotsGallery };
