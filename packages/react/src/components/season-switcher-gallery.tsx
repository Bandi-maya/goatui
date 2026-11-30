"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { SPRING } from "./carousel-shared";

export interface Season {
  /** Season name on the radio chip and caption. */
  name: string;
  /** Scene photo. */
  src: string;
  /** Alt text; defaults to "<name> scene". */
  alt?: string;
  /** Caption note. */
  note?: string;
}

export interface SeasonSwitcherGalleryProps extends React.HTMLAttributes<HTMLElement> {
  /** One scene per season. */
  seasons: readonly Season[];
  /** Header title, e.g. "The same trail, four ways". */
  title?: string;
  /** Header subtitle. */
  subtitle?: string;
  /** Called when the season changes. */
  onSeasonChange?: (index: number) => void;
}

/** One scene, four seasons; radio chips swap the photo. */
const SeasonSwitcherGallery = React.forwardRef<HTMLElement, SeasonSwitcherGalleryProps>(
  ({ seasons, title, subtitle, onSeasonChange, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [season, setSeason] = React.useState(0);
    const cur = seasons.length > 0 ? seasons[Math.min(season, seasons.length - 1)] : undefined;

    return (
      <section
        ref={ref}
        className={cn("w-full max-w-xl select-none", className)}
        role="region"
        aria-roledescription="gallery"
        aria-label={props["aria-label"] ?? "Season switcher gallery"}
        {...props}
      >
        {title || subtitle ? (
          <div className="mb-3">
            {title ? <h3 className="text-sm font-bold text-foreground">{title}</h3> : null}
            {subtitle ? <p className="mt-0.5 text-[11px] text-muted-foreground">{subtitle}</p> : null}
          </div>
        ) : null}
        {cur ? (
          <figure className="overflow-hidden rounded-md border border-border bg-card shadow-sm">
            <div className="relative aspect-[8/5] w-full overflow-hidden">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.img
                  key={cur.src}
                  src={cur.src}
                  alt={cur.alt ?? `${cur.name} scene`}
                  initial={{ opacity: 0, scale: reduce ? 1 : 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={reduce ? { duration: 0.15 } : SPRING}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </AnimatePresence>
            </div>
            <figcaption className="flex items-center justify-between gap-2 px-3 py-2">
              <span className="text-xs font-semibold text-foreground">{cur.name}</span>
              {cur.note ? <span className="truncate text-[10px] text-muted-foreground">{cur.note}</span> : null}
            </figcaption>
          </figure>
        ) : null}
        <div className="mt-3 grid grid-cols-4 gap-2" role="radiogroup" aria-label="Season">
          {seasons.map((s, i) => (
            <button
              key={s.name}
              type="button"
              role="radio"
              aria-checked={season === i}
              onClick={() =>
                setSeason((a) => {
                  if (i !== a) onSeasonChange?.(i);
                  return i;
                })
              }
              className={cn(
                "rounded-md border px-2 py-1.5 text-[11px] font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                season === i ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-foreground hover:bg-muted"
              )}
            >
              {s.name}
            </button>
          ))}
        </div>
      </section>
    );
  }
);
SeasonSwitcherGallery.displayName = "SeasonSwitcherGallery";

export { SeasonSwitcherGallery };
