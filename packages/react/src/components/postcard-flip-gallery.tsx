"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { SPRING } from "./carousel-shared";

export interface Postcard {
  /** Front photo. */
  src: string;
  /** Place name on the front chip. */
  from: string;
  /** Message on the back. */
  message: string;
  /** Small line on the back footer, e.g. "Day 2". */
  day?: string;
  /** Two-letter stamp monogram on the back; defaults to "IN". */
  stamp?: string;
}

function PostcardItem({ card, reduce }: { card: Postcard; reduce: boolean }) {
  const [flipped, setFlipped] = React.useState(false);
  return (
    <button
      type="button"
      onClick={() => setFlipped((f) => !f)}
      aria-pressed={flipped}
      aria-label={`Postcard from ${card.from}, tap to ${flipped ? "see the photo" : "read the message"}`}
      className="w-full text-left focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
      style={{ perspective: 900 }}
    >
      <motion.span
        initial={false}
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={reduce ? { duration: 0 } : SPRING}
        className="relative block aspect-[8/5] w-full"
        style={{ transformStyle: "preserve-3d" }}
      >
        <span
          className="absolute inset-0 overflow-hidden rounded-md border border-border bg-card shadow-sm"
          style={{ backfaceVisibility: "hidden" }}
        >
          <img src={card.src} alt={`Postcard from ${card.from}`} loading="lazy" className="h-full w-full object-cover" />
          <span className="absolute left-2 top-2 rounded bg-background/85 px-1.5 py-px text-[10px] font-bold text-foreground">
            {card.from}
          </span>
        </span>
        <span
          className="absolute inset-0 flex flex-col justify-between rounded-md border border-border bg-card p-3 shadow-sm"
          style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
        >
          <span className="text-[11px] italic leading-relaxed text-foreground">&ldquo;{card.message}&rdquo;</span>
          <span className="flex items-center justify-between">
            <span className="text-[9px] font-semibold uppercase tracking-wide text-muted-foreground">{card.day ?? ""}</span>
            <span className="flex h-6 w-6 items-center justify-center rounded-sm border border-border bg-muted text-[8px] font-bold text-muted-foreground">
              {card.stamp ?? "IN"}
            </span>
          </span>
        </span>
      </motion.span>
    </button>
  );
}

export interface PostcardFlipGalleryProps extends React.HTMLAttributes<HTMLElement> {
  /** Postcards; tap one to read the back. */
  postcards: readonly Postcard[];
  /** Header title, e.g. "Postcards home". */
  title?: string;
  /** Header subtitle; defaults to "Tap a card to read the back". */
  subtitle?: string;
}

/** Flip a postcard to read the back. */
const PostcardFlipGallery = React.forwardRef<HTMLElement, PostcardFlipGalleryProps>(
  ({ postcards, title, subtitle, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    return (
      <section
        ref={ref}
        className={cn("w-full max-w-2xl select-none", className)}
        role="region"
        aria-roledescription="gallery"
        aria-label={props["aria-label"] ?? "Postcard flip gallery"}
        {...props}
      >
        {title || subtitle !== "" ? (
          <div className="mb-3">
            {title ? <h3 className="text-sm font-bold text-foreground">{title}</h3> : null}
            <p className="mt-0.5 text-[11px] text-muted-foreground">{subtitle ?? "Tap a card to read the back"}</p>
          </div>
        ) : null}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {postcards.map((c) => (
            <PostcardItem key={c.from} card={c} reduce={!!reduce} />
          ))}
        </div>
      </section>
    );
  }
);
PostcardFlipGallery.displayName = "PostcardFlipGallery";

export { PostcardFlipGallery };
