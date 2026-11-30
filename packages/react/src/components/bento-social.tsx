"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { BENTO_TILE, BentoStarIcon, BentoHeartIcon } from "./bento-shared";

export interface BentoSocialProps extends React.ComponentPropsWithoutRef<"section"> {
  /** Avatar initials shown in the overlap stack. */
  people?: string[];
  membersText?: string;
  membersSub?: string;
  rating?: string;
  ratingLabel?: string;
  stars?: number;
  quote?: string;
  quoteAuthor?: string;
  quoteIcon?: React.ReactNode;
  /** "Featured in" outlet names. Pass null to hide the strip. */
  featuredIn?: string[] | null;
}

/** Social-proof bento: avatar stack, rating, quote and press strip. */
const BentoSocial = React.forwardRef<HTMLElement, BentoSocialProps>(
  (
    {
      people = ["A", "D", "K", "M", "S", "R"],
      membersText = "+2,400 builders this week",
      membersSub = "Teams from 40 countries copy GOAT UI components every day.",
      rating = "4.9/5",
      ratingLabel = "average rating",
      stars = 5,
      quote = "Feels like it was designed inside our own team.",
      quoteAuthor = "Priya, design lead",
      quoteIcon = <BentoHeartIcon className="text-primary" />,
      featuredIn = ["UI Weekly", "Frontend Focus", "Designshot", "CodeDaily"],
      className,
      ...props
    },
    ref
  ) => (
    <section ref={ref} className={cn("w-full max-w-3xl select-none", className)} aria-label="Social proof bento" {...props}>
      <div className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4">
        <article className={cn(BENTO_TILE, "col-span-2 p-4 sm:p-5")}>
          <div className="flex items-center">
            {people.map((p, i) => (
              <span
                key={p + i}
                className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-card bg-primary/10 text-xs font-bold text-primary"
                style={{ marginLeft: i === 0 ? 0 : -8, zIndex: people.length - i }}
              >
                {p}
              </span>
            ))}
            <span className="ml-2 text-xs font-semibold text-foreground">{membersText}</span>
          </div>
          <p className="mt-2 text-xs text-muted-foreground">{membersSub}</p>
        </article>
        <article className={cn(BENTO_TILE, "p-4 sm:p-5")}>
          <div className="flex gap-0.5 text-amber-500">
            {Array.from({ length: stars }).map((_, i) => (
              <BentoStarIcon key={i} size={14} />
            ))}
          </div>
          <p className="mt-2 text-xl font-black tabular-nums text-foreground">{rating}</p>
          <p className="text-[11px] text-muted-foreground">{ratingLabel}</p>
        </article>
        <article className={cn(BENTO_TILE, "flex flex-col justify-between p-4 sm:p-5")}>
          {quoteIcon}
          <p className="mt-2 text-xs font-medium leading-snug text-foreground">&ldquo;{quote}&rdquo;</p>
          <p className="mt-1.5 text-[10px] text-muted-foreground">{quoteAuthor}</p>
        </article>
        {featuredIn && (
          <article className={cn(BENTO_TILE, "col-span-2 flex flex-wrap items-center justify-between gap-3 p-4 sm:col-span-4 sm:p-5")}>
            <span className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">Featured in</span>
            <div className="flex flex-wrap gap-x-5 gap-y-1 text-sm font-bold text-muted-foreground/70">
              {featuredIn.map((o) => (
                <span key={o}>{o}</span>
              ))}
            </div>
          </article>
        )}
      </div>
    </section>
  )
);
BentoSocial.displayName = "BentoSocial";

export { BentoSocial };
