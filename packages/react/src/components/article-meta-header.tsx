import * as React from "react";
import { cn } from "../lib/utils";

export interface ArticleMetaHeaderProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  title: string;
  /** Category shown above the title. */
  category?: string;
  /** Whole minutes to read. */
  readMinutes: number;
  /** Updated date as text, and an ISO value for the time element. */
  updated: string;
  updatedIso?: string;
  author?: string;
  tags?: string[];
}

/** The top of a docs article: category, title, then a meta line with author, last updated and reading time, and tags. */
const ArticleMetaHeader = React.forwardRef<HTMLElement, ArticleMetaHeaderProps>(({ title, category, readMinutes, updated, updatedIso, author, tags = [], className, ...props }, ref) => (
  <header ref={ref} className={cn("w-[40rem] max-w-full", className)} {...props}>
    {category && <p className="m-0 text-xs font-semibold uppercase tracking-wide text-muted-foreground">{category}</p>}
    <h1 className="m-0 mt-1 text-balance text-3xl font-semibold leading-tight text-foreground">{title}</h1>
    <p className="m-0 mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
      {author && <span className="font-medium text-foreground">{author}</span>}
      <span>Updated <time dateTime={updatedIso}>{updated}</time></span>
      <span aria-hidden className="h-1 w-1 rounded-full bg-muted-foreground/50" />
      <span>{readMinutes} min read</span>
    </p>
    {tags.length > 0 && <ul className="m-0 mt-3 flex list-none flex-wrap gap-1.5 p-0">{tags.map((t) => <li key={t} className="rounded-full border border-border px-3 py-1 text-xs text-foreground">{t}</li>)}</ul>}
  </header>
));
ArticleMetaHeader.displayName = "ArticleMetaHeader";
export { ArticleMetaHeader };
