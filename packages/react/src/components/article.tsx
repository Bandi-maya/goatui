import * as React from "react";
import { cn } from "../lib/utils";

export interface ArticleProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  /** Small label above the title, such as a section name. */
  kicker?: React.ReactNode;
  /** Page title, rendered as an h1. */
  title: React.ReactNode;
  /** Standfirst under the title. */
  lead?: React.ReactNode;
  /** Byline or meta row under the standfirst. */
  meta?: React.ReactNode;
  /** Content shown beside the body from the lg breakpoint, such as a table of contents. Hidden label via aside landmark. */
  aside?: React.ReactNode;
  /** Accessible name for the aside landmark. Default "Article sidebar". */
  asideLabel?: string;
}

/** Article layout: header (kicker, title, lead, meta), body column and an optional aside. */
export const Article = React.forwardRef<HTMLElement, ArticleProps>(
  ({ kicker, title, lead, meta, aside, asideLabel = "Article sidebar", className, children, ...props }, ref) => (
    <article ref={ref} className={cn("mx-auto w-full max-w-5xl", className)} {...props}>
      <header className="mb-8 max-w-[65ch]">
        {kicker && <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">{kicker}</p>}
        <h1 className="text-4xl font-bold tracking-tight text-foreground">{title}</h1>
        {lead && <p className="mt-4 text-xl leading-8 text-muted-foreground">{lead}</p>}
        {meta && <div className="mt-4">{meta}</div>}
      </header>
      <div className={cn(aside && "lg:grid lg:grid-cols-[minmax(0,1fr)_16rem] lg:gap-12")}>
        <div className="min-w-0">{children}</div>
        {aside && <aside aria-label={asideLabel} className="mt-8 lg:mt-0">{aside}</aside>}
      </div>
    </article>
  )
);
Article.displayName = "Article";
