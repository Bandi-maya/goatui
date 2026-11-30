import * as React from "react";
import { cn } from "../lib/utils";

/** Whole minutes to read, at least 1. Counts words in a string. */
export function readingMinutes(text: string, wordsPerMinute = 200): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / Math.max(1, wordsPerMinute)));
}

export interface ReadingTimeProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Minutes, if you already know them. Wins over text. */
  minutes?: number;
  /** Article text to count. */
  text?: string;
  /** Words per minute when counting text. Default 200. */
  wordsPerMinute?: number;
}

/** Small chip with the reading time, such as "4 min read". Renders nothing without minutes or text. */
export const ReadingTime = React.forwardRef<HTMLSpanElement, ReadingTimeProps>(({ minutes, text, wordsPerMinute = 200, className, ...props }, ref) => {
  const m = minutes ?? (text !== undefined ? readingMinutes(text, wordsPerMinute) : undefined);
  if (m === undefined) return null;
  return (
    <span ref={ref} className={cn("inline-flex items-center gap-1 rounded-full border border-border bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground", className)} {...props}>
      <svg aria-hidden="true" viewBox="0 0 16 16" className="size-3" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="8" cy="8" r="6.25" /><path d="M8 4.5V8l2.2 1.4" strokeLinecap="round" /></svg>
      {m} min read
    </span>
  );
});
ReadingTime.displayName = "ReadingTime";
