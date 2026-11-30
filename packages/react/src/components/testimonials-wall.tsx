"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TestimonialItem {
  quote: string;
  author: string;
  role?: string;
}

export interface TestimonialsWallProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  "aria-label": string;
  title?: string;
  items?: TestimonialItem[];
}

/** Masonry-style wall of short quotes, dealt round-robin into up to three columns. */
const TestimonialsWall = React.forwardRef<HTMLElement, TestimonialsWallProps>(
  ({ className, "aria-label": ariaLabel, title, items = [], ...props }, ref) => {
    const colCount = 3;
    const cols: TestimonialItem[][] = Array.from({ length: colCount }, () => []);
    items.forEach((it, i) => cols[i % colCount].push(it));
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
        <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
          {title && <h2 className="text-balance text-xl font-semibold tracking-tight text-foreground sm:text-2xl lg:text-3xl">{title}</h2>}
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {cols.map((col, i) => (
              <div key={i} className="flex flex-col gap-4">
                {col.map((t) => (
                  <figure key={`${t.author}-${t.quote.slice(0, 12)}`} className="rounded-xl border border-border bg-card p-4">
                    <blockquote className="text-sm leading-relaxed text-foreground">{t.quote}</blockquote>
                    <figcaption className="mt-2.5 text-xs text-muted-foreground">
                      {t.author}
                      {t.role ? ` · ${t.role}` : ""}
                    </figcaption>
                  </figure>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }
);
TestimonialsWall.displayName = "TestimonialsWall";

export { TestimonialsWall };
