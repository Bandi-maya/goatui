"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ArticleCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  "aria-label": string;
  title: string;
  excerpt?: string;
  category?: string;
  /** e.g. "6 min read". */
  readTime?: string;
  date?: string;
  author?: string;
  href?: string;
}

/** Article card: category chip, title, excerpt and a read-time/date meta line. */
const ArticleCard = React.forwardRef<HTMLElement, ArticleCardProps>(
  ({ className, "aria-label": ariaLabel, title, excerpt, category, readTime, date, author, href, ...props }, ref) => {
    const meta = [author, date, readTime].filter(Boolean).join(" · ");
    const body = (
      <>
        {category && (
          <span className="inline-flex rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">{category}</span>
        )}
        <p className="mt-2 text-base font-semibold tracking-tight text-foreground">{title}</p>
        {excerpt && <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{excerpt}</p>}
        {meta && <p className="mt-2 text-xs tabular-nums text-muted-foreground">{meta}</p>}
      </>
    );
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
        <div className="mx-auto max-w-md px-4 py-8 sm:px-6">
          {href ? (
            <a
              href={href}
              className="block rounded-2xl border border-border bg-card p-5 transition-colors hover:bg-muted/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {body}
            </a>
          ) : (
            <div className="rounded-2xl border border-border bg-card p-5">{body}</div>
          )}
        </div>
      </section>
    );
  }
);
ArticleCard.displayName = "ArticleCard";

export { ArticleCard };
