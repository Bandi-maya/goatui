"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RelatedPost {
  title: string;
  href?: string;
  excerpt?: string;
  date?: string;
  tag?: string;
  /** Cover media slot. */
  media?: React.ReactNode;
}

export interface RelatedPostsGridProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  "aria-label": string;
  title?: string;
  posts?: RelatedPost[];
}

/** Grid of related-post cards: cover, tag, underlined-on-hover title and date. */
const RelatedPostsGrid = React.forwardRef<HTMLElement, RelatedPostsGridProps>(
  ({ className, "aria-label": ariaLabel, title = "Related reading", posts = [], ...props }, ref) => (
    <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
        {title && <h2 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">{title}</h2>}
        {posts.length > 0 && (
          <div className={cn("grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3", title && "mt-6")}>
            {posts.map((p) => (
              <a
                key={p.title}
                href={p.href ?? "#"}
                className="group block rounded-xl border border-border bg-card transition-all hover:-translate-y-0.5 hover:shadow-sm motion-reduce:transition-none motion-reduce:hover:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <div className="aspect-[16/9] overflow-hidden rounded-t-xl bg-muted">
                  {p.media ?? <div className="size-full" aria-hidden />}
                </div>
                <div className="p-4">
                  {p.tag && (
                    <span className="inline-flex items-center rounded-full border border-border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                      {p.tag}
                    </span>
                  )}
                  <h3 className={cn("text-sm font-semibold text-foreground underline-offset-4 group-hover:underline sm:text-base", p.tag && "mt-2")}>
                    {p.title}
                  </h3>
                  {p.excerpt && <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-muted-foreground">{p.excerpt}</p>}
                  {p.date && <p className="mt-2 text-xs text-muted-foreground">{p.date}</p>}
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  )
);
RelatedPostsGrid.displayName = "RelatedPostsGrid";

export { RelatedPostsGrid };
