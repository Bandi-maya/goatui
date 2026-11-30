import * as React from "react";
import { cn } from "../lib/utils";

export interface DocSearchHitProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onSelect"> {
  /** Where the page lives, from the top section down. */
  path: string[];
  title: string;
  /** Text around the match. */
  snippet: string;
  /** Words to highlight in the title and snippet. */
  query?: string;
  onOpenHit?: () => void;
}

function mark(text: string, q?: string) {
  const t = q?.trim();
  if (!t) return text;
  const esc = t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return text.split(new RegExp("(" + esc + ")", "ig")).map((part, i) => i % 2 ? <mark key={i} className="rounded-sm bg-amber-300/50 px-0.5 text-inherit">{part}</mark> : part);
}

/** A docs search result: the section path with chevrons, a title and a snippet, with the query words highlighted. Press to open. */
const DocSearchHit = React.forwardRef<HTMLDivElement, DocSearchHitProps>(({ path, title, snippet, query, onOpenHit, className, ...props }, ref) => (
  <div ref={ref} className={cn("w-[40rem] max-w-full", className)} {...props}>
    <button type="button" onClick={onOpenHit} className="block w-full rounded-2xl border border-transparent px-4 py-3 text-left transition-[background-color,transform] duration-100 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [@media(hover:hover)]:hover:border-border [@media(hover:hover)]:hover:bg-muted/60">
      <span className="flex min-w-0 flex-wrap items-center gap-x-1 text-xs text-muted-foreground">
        {path.map((p, i) => <React.Fragment key={i}>{i > 0 && <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M6 3.500 10.500 8 6 12.500" /></svg>}<span>{p}</span></React.Fragment>)}
      </span>
      <span className="mt-1 block text-sm font-semibold text-foreground">{mark(title, query)}</span>
      <span className="mt-0.5 block text-sm leading-snug text-muted-foreground">{mark(snippet, query)}</span>
    </button>
  </div>
));
DocSearchHit.displayName = "DocSearchHit";
export { DocSearchHit };
