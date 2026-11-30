"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TagCloudItem {
  label: string;
  href?: string;
  count?: number;
  /** Visual weight, 1 (quiet) to 3 (loud). Default 2. */
  weight?: 1 | 2 | 3;
}

export interface TagCloudProps extends Omit<React.HTMLAttributes<HTMLElement>, "children"> {
  "aria-label": string;
  title?: string;
  items?: TagCloudItem[];
}

const SIZES: Record<1 | 2 | 3, string> = {
  1: "text-xs text-muted-foreground",
  2: "text-sm",
  3: "text-base font-semibold",
};

/** Wrapping cloud of tag pills, sized by weight. */
const TagCloud = React.forwardRef<HTMLElement, TagCloudProps>(
  ({ className, "aria-label": ariaLabel, title, items = [], ...props }, ref) => (
    <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
      <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
        {title && <h2 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{title}</h2>}
        <ul className={cn("flex flex-wrap items-baseline gap-2", title && "mt-3")}>
          {items.map((t) => {
            const cls = cn(
              "inline-flex min-h-9 items-center gap-1.5 rounded-full border border-border px-3.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              SIZES[t.weight ?? 2],
              t.href ? "text-foreground hover:bg-muted" : "text-foreground"
            );
            const inner = (
              <>
                {t.label}
                {t.count !== undefined && <span className="text-xs text-muted-foreground">{t.count}</span>}
              </>
            );
            return (
              <li key={t.label}>
                {t.href ? (
                  <a href={t.href} className={cls}>{inner}</a>
                ) : (
                  <span className={cls}>{inner}</span>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  )
);
TagCloud.displayName = "TagCloud";

export { TagCloud };
