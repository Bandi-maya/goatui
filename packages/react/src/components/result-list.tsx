"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface ResultItem {
  id: string;
  title: string;
  description?: string;
  meta?: React.ReactNode;
  href?: string;
}

export interface ResultListProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect" | "results"> {
  results?: ResultItem[];
  /** Substring highlighted in titles/descriptions. */
  highlightQuery?: string;
  onSelect?: (id: string) => void;
  emptyMessage?: React.ReactNode;
}

function Highlight({ text, query }: { text: string; query?: string }) {
  if (!query) return <>{text}</>;
  const idx = text.toLowerCase().indexOf(query.toLowerCase());
  if (idx < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, idx)}
      <mark className="bg-primary/15 text-foreground">{text.slice(idx, idx + query.length)}</mark>
      {text.slice(idx + query.length)}
    </>
  );
}

/** Search result list with optional query highlighting. */
export const ResultList = React.forwardRef<HTMLDivElement, ResultListProps>(function ResultList(
  { className, results = [], highlightQuery, onSelect, emptyMessage = "No results", ...props }, ref
) {
  return (
    <div ref={ref} className={cn("w-full", className)} {...props}>
      {results.length === 0 ? (
        <p className="py-8 text-center text-sm text-muted-foreground">{emptyMessage}</p>
      ) : (
        <ul className="divide-y divide-border">
          {results.map((r) => {
            const body = (
              <>
                <span className="flex items-center justify-between gap-3">
                  <span className="min-w-0 truncate text-sm font-medium text-foreground">
                    <Highlight text={r.title} query={highlightQuery} />
                  </span>
                  {r.meta && <span className="shrink-0 text-xs text-muted-foreground">{r.meta}</span>}
                </span>
                {r.description && (
                  <span className="mt-0.5 line-clamp-2 text-sm text-muted-foreground">
                    <Highlight text={r.description} query={highlightQuery} />
                  </span>
                )}
              </>
            );
            return (
              <li key={r.id}>
                {r.href ? (
                  <a href={r.href} onClick={() => onSelect?.(r.id)} className={cn("block px-2 py-3 transition-colors hover:bg-muted/60", FOCUS_RING)}>{body}</a>
                ) : (
                  <button type="button" onClick={() => onSelect?.(r.id)} className={cn("block w-full px-2 py-3 text-left transition-colors hover:bg-muted/60", FOCUS_RING)}>{body}</button>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
});
