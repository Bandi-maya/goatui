"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Happy-tails adoption story with photo pair and a family quote. */
export interface AdoptionStoryCardProps extends React.HTMLAttributes<HTMLDivElement> {
  petName?: string;
  adoptedAgo?: string;
  quote?: string;
  family?: string;
}

export const AdoptionStoryCard = React.forwardRef<HTMLDivElement, AdoptionStoryCardProps>(
  function AdoptionStoryCard(
    {
      className,
      petName = "Coco",
      adoptedAgo = "adopted 6 months ago",
      quote = "She slept through the first night like she had always lived here.",
      family = "The Reddys, Hyderabad",
      ...props
    },
    ref
  ) {
    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <span className="rounded-full bg-success/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.06em] text-success">
          Happy tails
        </span>
        <div className="mt-2.5 grid grid-cols-2 gap-2">
          <div aria-hidden="true" className="h-20 rounded-md bg-gradient-to-br from-primary/30 to-warning/30" />
          <div aria-hidden="true" className="h-20 rounded-md bg-gradient-to-br from-success/30 to-primary/30" />
        </div>
        <p className="mt-2.5 text-sm font-semibold text-foreground">
          {petName} <span className="font-normal text-muted-foreground">· {adoptedAgo}</span>
        </p>
        <blockquote className="mt-1.5 border-l-2 border-primary/40 pl-2.5 text-sm italic leading-relaxed text-muted-foreground">
          "{quote}"
        </blockquote>
        <p className="mt-1.5 text-xs text-muted-foreground">{family}</p>
      </div>
    );
  }
);

export default AdoptionStoryCard;
