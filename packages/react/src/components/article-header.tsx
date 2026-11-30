"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ArticleHeaderTag {
  label: string;
  href?: string;
}

export interface ArticleHeaderProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  "aria-label": string;
  tags?: ArticleHeaderTag[];
  title?: string;
  standfirst?: string;
  authorName?: string;
  /** Avatar slot rendered before the author name. */
  authorAvatar?: React.ReactNode;
  date?: string;
  readingTime?: string;
  /** Optional hero media below the meta row. */
  media?: React.ReactNode;
}

/** Editorial article header: tag pills, title, standfirst, meta row and optional hero media. */
const ArticleHeader = React.forwardRef<HTMLElement, ArticleHeaderProps>(
  ({ className, "aria-label": ariaLabel, tags = [], title, standfirst, authorName, authorAvatar, date, readingTime, media, ...props }, ref) => (
    <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
      <div className="mx-auto max-w-3xl px-4 pt-12 sm:px-6 sm:pt-16">
        {tags.length > 0 && (
          <ul className="flex flex-wrap gap-2">
            {tags.map((t) => (
              <li key={t.label}>
                {t.href ? (
                  <a
                    href={t.href}
                    className="inline-flex min-h-8 items-center rounded-full border border-border px-3 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {t.label}
                  </a>
                ) : (
                  <span className="inline-flex min-h-8 items-center rounded-full border border-border px-3 text-xs font-medium text-muted-foreground">{t.label}</span>
                )}
              </li>
            ))}
          </ul>
        )}
        {title && (
          <h1 className={cn("text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl", tags.length > 0 && "mt-4")}>{title}</h1>
        )}
        {standfirst && <p className="mt-3 text-base leading-relaxed text-muted-foreground sm:text-lg">{standfirst}</p>}
        {(authorName || date || readingTime) && (
          <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted-foreground">
            {authorAvatar && <span className="inline-flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-muted">{authorAvatar}</span>}
            {authorName && <span className="font-medium text-foreground">{authorName}</span>}
            {date && <span>{date}</span>}
            {date && readingTime && <span aria-hidden>·</span>}
            {readingTime && <span>{readingTime}</span>}
          </div>
        )}
        {media && <div className="mt-6 overflow-hidden rounded-xl border border-border bg-muted">{media}</div>}
      </div>
    </section>
  )
);
ArticleHeader.displayName = "ArticleHeader";

export { ArticleHeader };
