import * as React from "react";
import { cn } from "../lib/utils";

export interface RelatedRead { id: string; title: string; category?: string; minutes?: number }
export interface RelatedReadsListProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  heading?: string;
  items: RelatedRead[];
  onOpenRead?: (id: string) => void;
}

/** Related articles as a short list: title, a category chip and the reading time. Each row is one button with a chevron. */
const RelatedReadsList = React.forwardRef<HTMLElement, RelatedReadsListProps>(({ heading = "Related reading", items, onOpenRead, className, ...props }, ref) => (
  <section ref={ref} aria-label={heading} className={cn("w-[34rem] max-w-full", className)} {...props}>
    <h3 className="m-0 mb-1 text-sm font-semibold text-foreground">{heading}</h3>
    <ul className="m-0 list-none divide-y divide-border rounded-2xl border border-border bg-card p-0">
      {items.map((r) => (
        <li key={r.id} className="list-none">
          <button type="button" onClick={() => onOpenRead?.(r.id)} className="flex min-h-14 w-full min-w-0 items-center gap-3 rounded-2xl px-4 py-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring [@media(hover:hover)]:hover:bg-muted/60">
            <span className="min-w-0 flex-1"><span className="block text-sm font-medium text-foreground">{r.title}</span><span className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">{r.category && <span className="rounded-full bg-muted px-2 py-0.5">{r.category}</span>}{r.minutes !== undefined && <span>{r.minutes} min read</span>}</span></span>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="shrink-0 text-muted-foreground"><path d="M6 3.500 10.500 8 6 12.500" /></svg>
          </button>
        </li>
      ))}
    </ul>
  </section>
));
RelatedReadsList.displayName = "RelatedReadsList";
export { RelatedReadsList };
