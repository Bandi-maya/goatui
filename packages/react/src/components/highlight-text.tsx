import * as React from "react";
import { cn } from "../lib/utils";

export interface HighlightTextProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "children"> {
  text: string;
  /** What to mark. A string or a list of strings. Empty entries are ignored. */
  query?: string | string[];
  caseSensitive?: boolean;
  /** Class for the mark elements. */
  markClassName?: string;
}

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Marks every match of the query in the text with a mark element. Plain text is returned untouched when nothing matches. */
export const HighlightText = React.forwardRef<HTMLSpanElement, HighlightTextProps>(({ text, query, caseSensitive = false, markClassName, className, ...props }, ref) => {
  const terms = (Array.isArray(query) ? query : query ? [query] : []).filter(Boolean).sort((a, b) => b.length - a.length);
  let parts: string[] = [text];
  if (terms.length) {
    const re = new RegExp(`(${terms.map(escape).join("|")})`, caseSensitive ? "g" : "gi");
    parts = text.split(re);
  }
  return (
    <span ref={ref} className={className} {...props}>
      {parts.map((p, i) =>
        i % 2 === 1 && terms.length ? (
          <mark key={i} className={cn("rounded-sm bg-primary/20 px-0.5 text-inherit", markClassName)}>{p}</mark>
        ) : (
          <React.Fragment key={i}>{p}</React.Fragment>
        )
      )}
    </span>
  );
});
HighlightText.displayName = "HighlightText";
