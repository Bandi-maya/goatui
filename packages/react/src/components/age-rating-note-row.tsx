"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface AgeRatingNoteRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Film title. */
  film: string;
  /** Rating label as given by the board, for example 12A. */
  rating: string;
  /** Descriptor text, for example Moderate threat, infrequent strong language. */
  descriptor?: string;
  /** Entry note from the cinema, for example Under 12s with an adult. */
  entry?: string;
}

/** An age rating note row. Film, the rating in a bordered badge with Rated in words, the board descriptor and the cinema entry note. A plain frame, every word is a prop. */
const AgeRatingNoteRow = React.forwardRef<HTMLDivElement, AgeRatingNoteRowProps>(({ film, rating, descriptor, entry, className, ...props }, ref) => (
  <div ref={ref} className={cn("flex w-full max-w-md items-start gap-3 rounded-md border-2 border-border bg-card p-3", className)} {...props}>
    <span aria-hidden className="flex h-10 min-w-[2.5rem] shrink-0 items-center justify-center rounded-md border-2 border-foreground px-1 text-sm font-semibold text-foreground">{rating}</span>
    <div className="min-w-0"><p className="break-words text-sm font-semibold text-foreground">{film}</p><p className="text-xs font-semibold text-foreground">Rated {rating}</p>{descriptor && <p className="break-words text-xs text-muted-foreground">{descriptor}</p>}{entry && <p className="break-words text-xs text-muted-foreground">{entry}</p>}</div>
  </div>
));
AgeRatingNoteRow.displayName = "AgeRatingNoteRow";

export { AgeRatingNoteRow };
