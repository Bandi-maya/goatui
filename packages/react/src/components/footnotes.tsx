import * as React from "react";
import { cn } from "../lib/utils";

export interface FootnoteRefProps extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "id"> {
  /** Footnote number. Links to #fn-<id> in the same page. */
  id: number | string;
  /** Prefix for ids, so two articles on one page do not clash. Default "fn". */
  idPrefix?: string;
}

/** Superscript link to a footnote. Pair with Footnotes using the same id and prefix. */
export const FootnoteRef = React.forwardRef<HTMLAnchorElement, FootnoteRefProps>(({ id, idPrefix = "fn", className, ...props }, ref) => (
  <sup>
    <a
      ref={ref}
      id={`${idPrefix}ref-${id}`}
      href={`#${idPrefix}-${id}`}
      aria-label={`Footnote ${id}`}
      className={cn("relative ml-0.5 inline-flex min-h-4 min-w-4 items-center justify-center text-xs font-medium text-primary no-underline hover:underline after:absolute after:left-1/2 after:top-1/2 after:size-11 after:-translate-x-1/2 after:-translate-y-1/2 after:content-['']", className)}
      {...props}
    >
      {id}
    </a>
  </sup>
));
FootnoteRef.displayName = "FootnoteRef";

export interface FootnoteItem {
  id: number | string;
  content: React.ReactNode;
}

export interface FootnotesProps extends React.HTMLAttributes<HTMLElement> {
  notes: FootnoteItem[];
  idPrefix?: string;
  /** Heading text. Default "Footnotes". */
  title?: string;
  /** Accessible label of each back link. Default "Back to text". */
  backLabel?: string;
}

/** Numbered footnote list with back links to the references. */
export const Footnotes = React.forwardRef<HTMLElement, FootnotesProps>(({ notes, idPrefix = "fn", title = "Footnotes", backLabel = "Back to text", className, ...props }, ref) => (
  <section ref={ref} aria-label={title} className={cn("mt-10 border-t border-border pt-4 text-sm text-muted-foreground", className)} {...props}>
    <h2 className="mb-2 text-xs font-semibold uppercase tracking-widest">{title}</h2>
    <ol className="space-y-2">
      {notes.map((n) => (
        <li key={n.id} id={`${idPrefix}-${n.id}`} value={typeof n.id === "number" ? n.id : undefined}>
          {n.content}{" "}
          <a href={`#${idPrefix}ref-${n.id}`} aria-label={`${backLabel} ${n.id}`} className="text-primary no-underline hover:underline">↩</a>
        </li>
      ))}
    </ol>
  </section>
));
Footnotes.displayName = "Footnotes";
