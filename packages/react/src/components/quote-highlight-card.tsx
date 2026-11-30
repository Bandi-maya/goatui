"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface QuoteHighlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  quote?: string;
  book?: string;
  page?: number;
  note?: string;
}

/** Highlight quote card: a saved passage with its source and an optional note. */
export const QuoteHighlightCard = React.forwardRef<HTMLDivElement, QuoteHighlightCardProps>(function QuoteHighlightCard(
  { className, quote = "Words are pale shadows of forgotten names.", book = "The Name of the Wind", page = 88, note, ...props }, ref
) {
  return (
    <figure ref={ref} className={cn("w-full max-w-sm rounded-xl border border-border bg-card p-4", className)} {...props}>
      <blockquote className="border-l-2 border-primary pl-3 text-sm italic leading-relaxed text-foreground">
        <span aria-hidden className="mr-1 text-lg not-italic text-primary">&ldquo;</span>{quote}
      </blockquote>
      <figcaption className="mt-2 flex items-baseline justify-between gap-2 text-xs text-muted-foreground">
        <span className="min-w-0 break-words">{book}</span>
        <span className="shrink-0 tabular-nums">p. {page}</span>
      </figcaption>
      {note && <p className="mt-2 break-words rounded-lg bg-muted p-2 text-xs text-muted-foreground">{note}</p>}
    </figure>
  );
});
