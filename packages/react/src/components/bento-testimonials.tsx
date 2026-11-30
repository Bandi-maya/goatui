"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { BENTO_TILE, BentoStarIcon, BentoQuoteIcon } from "./bento-shared";

export interface BentoTestimonialItem {
  name: string;
  text: string;
  /** 0-5. */
  stars?: number;
}

export interface BentoTestimonialsProps extends React.ComponentPropsWithoutRef<"section"> {
  quote?: string;
  quoteName?: string;
  quoteRole?: string;
  quoteInitial?: string;
  quoteIcon?: React.ReactNode;
  rating?: string;
  ratingLabel?: string;
  stars?: number;
  avatarInitials?: string[];
  membersText?: string;
  membersLabel?: string;
  testimonials?: BentoTestimonialItem[];
}

const DEFAULT_TESTIMONIALS: BentoTestimonialItem[] = [
  { name: "Aarav", text: "Shipped our landing in a day.", stars: 5 },
  { name: "Diya", text: "No jank, no layout jumps.", stars: 5 },
  { name: "Kiran", text: "Changed two tokens, done.", stars: 4 },
];

/** Testimonials bento: one large quote, rating tile, avatar tile and small quotes. */
const BentoTestimonials = React.forwardRef<HTMLElement, BentoTestimonialsProps>(
  (
    {
      quote = "Feels like it was designed inside our own team. We pasted three grids and shipped the same afternoon.",
      quoteName = "Priya",
      quoteRole = "Design lead",
      quoteInitial = "P",
      quoteIcon = <BentoQuoteIcon size={22} className="text-primary" />,
      rating = "4.9/5",
      ratingLabel = "average rating",
      stars = 5,
      avatarInitials = ["A", "D", "K", "H", "S"],
      membersText = "+2,400 builders",
      membersLabel = "joined this week",
      testimonials = DEFAULT_TESTIMONIALS,
      className,
      ...props
    },
    ref
  ) => (
    <section ref={ref} className={cn("w-full max-w-3xl select-none", className)} aria-label="Testimonials bento" {...props}>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <figure className={cn(BENTO_TILE, "m-0 flex flex-col gap-3 p-4 sm:col-span-2 sm:row-span-2 sm:p-6")}>
          {quoteIcon}
          <blockquote className="text-base font-semibold leading-snug text-foreground sm:text-lg">{quote}</blockquote>
          <figcaption className="mt-auto flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-xs font-black text-primary">{quoteInitial}</span>
            <span>
              <span className="block text-xs font-bold text-foreground">{quoteName}</span>
              <span className="block text-[11px] text-muted-foreground">{quoteRole}</span>
            </span>
          </figcaption>
        </figure>
        <div className={cn(BENTO_TILE, "flex flex-col gap-1 p-4")}>
          <div className="flex gap-0.5 text-primary">
            {Array.from({ length: stars }).map((_, i) => (
              <BentoStarIcon key={i} size={14} />
            ))}
          </div>
          <p className="text-2xl font-black tracking-tight text-foreground">{rating}</p>
          <p className="text-[11px] text-muted-foreground">{ratingLabel}</p>
        </div>
        <div className={cn(BENTO_TILE, "flex flex-col gap-1.5 p-4")}>
          <div className="flex -space-x-1.5">
            {avatarInitials.map((n) => (
              <span key={n} className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-card bg-primary/10 text-[10px] font-black text-primary">{n}</span>
            ))}
          </div>
          <p className="text-xs font-bold text-foreground">{membersText}</p>
          <p className="text-[11px] text-muted-foreground">{membersLabel}</p>
        </div>
        {testimonials.map((q) => (
          <figure key={q.name} className={cn(BENTO_TILE, "m-0 flex flex-col gap-2 p-4")}>
            <blockquote className="text-xs font-semibold leading-snug text-foreground">{q.text}</blockquote>
            <figcaption className="mt-auto flex items-center justify-between">
              <span className="text-[11px] font-bold text-muted-foreground">{q.name}</span>
              <span className="flex gap-0.5 text-primary">
                {Array.from({ length: q.stars ?? 5 }).map((_, i) => (
                  <BentoStarIcon key={i} size={10} />
                ))}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
);
BentoTestimonials.displayName = "BentoTestimonials";

export { BentoTestimonials };
