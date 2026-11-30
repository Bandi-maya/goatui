"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { IconChevronRight } from "../lib/sections";

export interface PostListRowProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  "aria-label": string;
  title: string;
  href?: string;
  date?: string;
  excerpt?: string;
  tag?: string;
}

/** One archive-list row: date, title, excerpt, tag and a chevron that slides on hover. */
const PostListRow = React.forwardRef<HTMLElement, PostListRowProps>(
  ({ className, "aria-label": ariaLabel, title, href = "#", date, excerpt, tag, ...props }, ref) => (
    <article ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
      <a
        href={href}
        className="group flex items-start gap-3 border-b border-border px-4 py-4 transition-colors hover:bg-muted/50 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:items-center sm:gap-6 sm:px-6"
      >
        {date && (
          <span className="mt-0.5 w-20 shrink-0 text-xs tabular-nums text-muted-foreground sm:mt-0 sm:w-24 sm:text-sm">{date}</span>
        )}
        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm font-semibold text-foreground underline-offset-4 group-hover:underline sm:text-base">{title}</span>
          {excerpt && <span className="mt-0.5 block truncate text-xs text-muted-foreground sm:text-sm">{excerpt}</span>}
        </span>
        {tag && (
          <span className="hidden shrink-0 rounded-full border border-border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground sm:inline-flex">
            {tag}
          </span>
        )}
        <IconChevronRight
          size={16}
          className="mt-1 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-foreground motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 sm:mt-0"
        />
      </a>
    </article>
  )
);
PostListRow.displayName = "PostListRow";

export { PostListRow };
