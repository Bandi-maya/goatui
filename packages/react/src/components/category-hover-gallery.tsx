"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { SPRING, type CarouselSlide } from "./carousel-shared";

export interface CategoryHoverGalleryProps extends React.HTMLAttributes<HTMLElement> {
  /** Photos; the category list is built from their tags. */
  slides: readonly CarouselSlide[];
  /** Explicit category order; defaults to first-seen tag order. */
  categories?: readonly string[];
  /** Called when the active category changes. */
  onCategoryChange?: (category: string) => void;
  /** Helper line under the gallery; empty string hides it. */
  hint?: string;
}

/** Hover a category; the active pill springs along and the preview swaps. */
const CategoryHoverGallery = React.forwardRef<HTMLElement, CategoryHoverGalleryProps>(
  ({ slides, categories, onCategoryChange, hint = "Sweep the categories; the active card springs along and the preview swaps.", className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const list = React.useMemo(() => {
      const tags = categories ?? Array.from(new Set(slides.map((p) => p.tag).filter((t): t is string => Boolean(t))));
      return tags.map((tag) => ({ tag, photos: slides.filter((p) => p.tag === tag) }));
    }, [slides, categories]);
    const [active, setActive] = React.useState(0);

    const pick = (i: number) => {
      setActive((a) => {
        if (i !== a && list[i]) onCategoryChange?.(list[i].tag);
        return i;
      });
    };

    const cur = list[Math.min(active, Math.max(list.length - 1, 0))];
    const hero = cur?.photos[0];

    return (
      <section
        ref={ref}
        className={cn("w-full max-w-3xl select-none", className)}
        role="region"
        aria-roledescription="gallery"
        aria-label={props["aria-label"] ?? "Category hover gallery"}
        {...props}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="shrink-0 sm:w-52">
            {list.map((c, i) => (
              <button
                key={c.tag}
                type="button"
                aria-pressed={i === active}
                onMouseEnter={() => pick(i)}
                onFocus={() => pick(i)}
                onClick={() => pick(i)}
                className="relative flex w-full items-center justify-between rounded-md px-3 py-2 text-left focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
              >
                {i === active ? (
                  <motion.span
                    layoutId="cat-hover"
                    transition={reduce ? { duration: 0 } : SPRING}
                    className="absolute inset-0 rounded-md border border-border bg-card shadow-sm"
                  />
                ) : null}
                <span className="relative text-xs font-bold text-foreground">{c.tag}</span>
                <span className="relative text-[10px] text-muted-foreground">
                  {c.photos.length} shot{c.photos.length === 1 ? "" : "s"}
                </span>
              </button>
            ))}
          </div>
          <div className="relative min-w-0 flex-1 overflow-hidden rounded-md border border-border bg-muted/40 shadow-sm">
            {cur && hero ? (
              <AnimatePresence mode="wait" initial={false}>
                <motion.figure
                  key={cur.tag}
                  className="m-0"
                  initial={{ opacity: 0, scale: reduce ? 1 : 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={reduce ? { duration: 0.12 } : { duration: 0.25, ease: "easeOut" }}
                >
                  <img src={hero.src} alt={hero.alt} className="aspect-[4/3] w-full object-cover sm:aspect-[16/9]" draggable={false} />
                  <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between px-3 pb-2.5 pt-8 bg-black/32">
                    <span className="text-sm font-bold text-white">{hero.title ?? hero.alt}</span>
                    <span className="text-[10px] font-semibold uppercase tracking-widest text-white/80">{cur.tag}</span>
                  </figcaption>
                </motion.figure>
              </AnimatePresence>
            ) : null}
          </div>
        </div>
        {hint ? <p className="mt-2 text-center text-[11px] text-muted-foreground">{hint}</p> : null}
      </section>
    );
  }
);
CategoryHoverGallery.displayName = "CategoryHoverGallery";

export { CategoryHoverGallery };
