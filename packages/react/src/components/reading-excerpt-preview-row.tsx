"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface ReadingExcerptPreviewRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  chapter?: string;
  excerpt?: string;
  minutes?: number;
}

/** Reading excerpt preview row: a short passage from the book with the chapter and reading time. */
export const ReadingExcerptPreviewRow = React.forwardRef<HTMLDivElement, ReadingExcerptPreviewRowProps>(function ReadingExcerptPreviewRow(
  { className, chapter = "Chapter one", excerpt = "The lighthouse had been dark for eleven winters when the post boat brought a letter addressed to no one.", minutes = 3, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{chapter}</p>
        <p className="break-words text-xs italic text-muted-foreground">{excerpt}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", "border-primary/40 bg-primary/10 text-primary")}>{`${minutes} min read`}</span>
    </div>
  );
});
