"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { HeartIcon } from "./carousel-shared";

const StarIcon = ({ size = 10, className }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" stroke="none" className={className} aria-hidden>
    <path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.2 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8z" />
  </svg>
);

export interface ListingCard {
  /** Card title, also used as the save key and alt text. */
  title: string;
  /** Photo URLs; hovering the card cycles them. */
  photos: readonly string[];
  /** Price per night, display-ready, e.g. "₹3,400". */
  price?: string;
  /** Rating text, e.g. "4.9". */
  rating?: string;
  /** Price suffix, default "night". */
  priceSuffix?: string;
}

export interface ListingCardsGalleryProps extends React.HTMLAttributes<HTMLElement> {
  /** Stay listings. */
  listings: readonly ListingCard[];
  /** Cycle interval in ms while a card is hovered. */
  cycleMs?: number;
  /** Controlled saved titles. */
  saved?: readonly string[];
  /** Uncontrolled initial saved titles. */
  defaultSaved?: readonly string[];
  /** Called when the saved set changes. */
  onSavedChange?: (titles: string[]) => void;
  /** Helper line under the grid; empty string hides it. */
  hint?: string;
}

/** Stay-listing cards; hovering cycles each card's own photo set, heart to save. */
const ListingCardsGallery = React.forwardRef<HTMLElement, ListingCardsGalleryProps>(
  (
    { listings, cycleMs = 900, saved, defaultSaved = [], onSavedChange, hint = "Hover a stay to flip through its photos.", className, ...props },
    ref
  ) => {
    const reduce = useReducedMotion();
    const [hover, setHover] = React.useState<number | null>(null);
    const [frame, setFrame] = React.useState(0);
    const [innerSaved, setInnerSaved] = React.useState<ReadonlySet<string>>(() => new Set(defaultSaved));
    const savedSet = saved !== undefined ? new Set(saved) : innerSaved;

    React.useEffect(() => {
      if (hover === null || reduce) return;
      const id = setInterval(() => setFrame((f) => f + 1), cycleMs);
      return () => clearInterval(id);
    }, [hover, cycleMs, reduce]);

    const toggle = (t: string) => {
      const next = new Set(savedSet);
      if (next.has(t)) next.delete(t);
      else next.add(t);
      if (saved === undefined) setInnerSaved(next);
      onSavedChange?.(Array.from(next));
    };

    return (
      <section
        ref={ref}
        className={cn("w-full max-w-2xl select-none", className)}
        role="region"
        aria-roledescription="gallery"
        aria-label={props["aria-label"] ?? "Stay listings"}
        {...props}
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {listings.map((l, li) => {
            const active = hover === li;
            const cur = l.photos[active && l.photos.length > 0 ? frame % l.photos.length : 0];
            const isSaved = savedSet.has(l.title);
            return (
              <figure
                key={l.title}
                className="m-0 overflow-hidden rounded-md border border-border bg-card shadow-sm"
                onMouseEnter={() => {
                  setHover(li);
                  setFrame(1);
                }}
                onMouseLeave={() => {
                  setHover(null);
                  setFrame(0);
                }}
                onFocus={() => {
                  setHover(li);
                  setFrame(1);
                }}
                onBlur={() => {
                  setHover(null);
                  setFrame(0);
                }}
                tabIndex={0}
              >
                <div className="relative overflow-hidden">
                  {cur ? (
                    <AnimatePresence initial={false} mode="popLayout">
                      <motion.img
                        key={cur}
                        src={cur}
                        alt={l.title}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: reduce ? 0 : 0.3 }}
                        draggable={false}
                        className="aspect-[3/2] w-full object-cover"
                      />
                    </AnimatePresence>
                  ) : null}
                  <button
                    type="button"
                    aria-label={isSaved ? `Remove ${l.title} from saved` : `Save ${l.title}`}
                    aria-pressed={isSaved}
                    onClick={() => toggle(l.title)}
                    className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-sm transition-transform active:scale-90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                  >
                    <HeartIcon size={13} className={isSaved ? "fill-primary text-primary" : ""} />
                  </button>
                  <span className="absolute bottom-2 left-1/2 flex -translate-x-1/2 gap-1" aria-hidden>
                    {l.photos.map((s, i) => (
                      <span
                        key={s + i}
                        className={cn(
                          "h-1 w-1 rounded-full transition-colors",
                          (active && l.photos.length > 0 ? frame % l.photos.length : 0) === i ? "bg-white" : "bg-white/50"
                        )}
                      />
                    ))}
                  </span>
                </div>
                <figcaption className="px-2.5 py-2">
                  <span className="flex items-center justify-between gap-2">
                    <span className="min-w-0 truncate text-[11px] font-semibold text-foreground">{l.title}</span>
                    {l.rating ? (
                      <span className="flex shrink-0 items-center gap-0.5 text-[10px] font-semibold text-foreground">
                        <StarIcon size={10} className="text-primary" />
                        {l.rating}
                      </span>
                    ) : null}
                  </span>
                  {l.price ? (
                    <span className="mt-0.5 block text-[10px] text-muted-foreground">
                      <span className="font-bold tabular-nums text-foreground">{l.price}</span> {l.priceSuffix ?? "night"}
                    </span>
                  ) : null}
                </figcaption>
              </figure>
            );
          })}
        </div>
        {hint ? <p className="mt-2 text-center text-[11px] text-muted-foreground">{hint}</p> : null}
      </section>
    );
  }
);
ListingCardsGallery.displayName = "ListingCardsGallery";

export { ListingCardsGallery };
