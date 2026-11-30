"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { BENTO_TILE, bentoImg, BentoImageIcon } from "./bento-shared";

export interface BentoMediaImage {
  kind: "image";
  src: string;
  alt: string;
  /** Tailwind span classes, e.g. "col-span-2 row-span-2". */
  span?: string;
}

export interface BentoMediaCard {
  kind: "card";
  icon?: React.ReactNode;
  /** Leading value, e.g. "98%" or "2,400 photos". */
  value: string;
  text: string;
  span?: string;
}

export type BentoMediaItem = BentoMediaImage | BentoMediaCard;

export interface BentoMediaProps extends React.ComponentPropsWithoutRef<"section"> {
  items?: BentoMediaItem[];
}

const DEFAULT_ITEMS: BentoMediaItem[] = [
  { kind: "image", src: bentoImg("goat-coast", 720, 560), alt: "North coast", span: "col-span-2 row-span-2" },
  { kind: "card", icon: <BentoImageIcon />, value: "2,400 photos", text: "organised into themed albums", span: "col-span-2" },
  { kind: "image", src: bentoImg("goat-cafe", 360, 560), alt: "Corner cafe", span: "row-span-2" },
  { kind: "image", src: bentoImg("goat-forest", 360, 280), alt: "Pine forest" },
  { kind: "card", value: "98%", text: "say it feels native" },
  { kind: "image", src: bentoImg("goat-tokyo", 720, 280), alt: "Night district", span: "col-span-2" },
];

/** Media bento: photos and text cards woven into one masonry-style grid. */
const BentoMedia = React.forwardRef<HTMLElement, BentoMediaProps>(
  ({ items = DEFAULT_ITEMS, className, ...props }, ref) => (
    <section ref={ref} className={cn("w-full max-w-3xl select-none", className)} aria-label="Media bento" {...props}>
      <div className="grid auto-rows-[104px] grid-cols-2 gap-2.5 sm:auto-rows-[128px] sm:grid-cols-4 sm:gap-3">
        {items.map((item, i) =>
          item.kind === "image" ? (
            <figure key={i} className={cn("overflow-hidden rounded-md border border-border", item.span)}>
              <img src={item.src} alt={item.alt} loading="lazy" className="h-full w-full object-cover" />
            </figure>
          ) : (
            <article key={i} className={cn(BENTO_TILE, "flex items-center gap-3 p-4", item.span)}>
              {item.icon && (
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">{item.icon}</span>
              )}
              <p className="text-xs leading-snug text-muted-foreground sm:text-sm">
                <span className="font-bold text-foreground">{item.value}</span> {item.text}
              </p>
            </article>
          )
        )}
      </div>
    </section>
  )
);
BentoMedia.displayName = "BentoMedia";

export { BentoMedia };
