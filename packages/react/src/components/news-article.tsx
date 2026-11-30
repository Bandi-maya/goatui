"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface NewsArticleProps extends Omit<React.HTMLAttributes<HTMLElement>, "children"> {
  paper: string;
  dateline?: string;
  headline: string;
  standfirst: React.ReactNode;
  byline?: string;
  saved?: boolean;
  defaultSaved?: boolean;
  onSavedChange?: (saved: boolean) => void;
}

/** A broadsheet-style article card with a save toggle. */
const NewsArticle = React.forwardRef<HTMLElement, NewsArticleProps>(
  ({ paper, dateline, headline, standfirst, byline, saved, defaultSaved = false, onSavedChange, className, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultSaved);
    const on = saved ?? inner;
    return (
      <article ref={ref} className={cn("w-full max-w-[380px] rounded-lg border border-border bg-card p-5 text-card-foreground shadow-md", className)} {...props}>
        <header className="flex items-baseline justify-between gap-2 border-b border-border pb-2">
          <span className="font-serif text-sm font-bold italic">{paper}</span>
          {dateline ? <span className="text-[10px] uppercase tracking-wider text-muted-foreground">{dateline}</span> : null}
        </header>
        <h3 className="mt-3 font-serif text-2xl font-bold leading-tight tracking-tight">{headline}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{standfirst}</p>
        <div className="mt-3 flex items-center justify-between gap-2 border-t border-border pt-2 text-xs text-muted-foreground">
          <span>{byline}</span>
          <button
            type="button"
            aria-pressed={on}
            onClick={() => {
              if (saved === undefined) setInner(!on);
              onSavedChange?.(!on);
            }}
            className={cn(
              "min-h-11 min-w-11 rounded-full px-4 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              on ? "bg-primary text-primary-foreground" : "border border-border text-foreground"
            )}
          >
            {on ? "Saved" : "Save"}
          </button>
        </div>
      </article>
    );
  }
);
NewsArticle.displayName = "NewsArticle";

export { NewsArticle };
