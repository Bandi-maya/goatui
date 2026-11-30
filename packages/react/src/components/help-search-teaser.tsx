"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HelpSearchTeaserProps extends Omit<React.HTMLAttributes<HTMLElement>, "onSubmit" | "title"> {
  /** Called with the trimmed query. Blank searches are ignored. */
  onSearch: (query: string) => void;
  /** Popular questions shown as buttons. */
  suggestions?: readonly string[];
  onSuggestion?: (text: string) => void;
  /** Link to the full help center. */
  browseHref?: string;
  title?: string;
  placeholder?: string;
}

/** Small help search box with a few popular questions and a link to the help center. */
const HelpSearchTeaser = React.forwardRef<HTMLElement, HelpSearchTeaserProps>(({ onSearch, suggestions = [], onSuggestion, browseHref, title = "Need a hand?", placeholder = "Search help", className, ...props }, ref) => {
  const [q, setQ] = React.useState("");
  return (
    <section ref={ref} aria-label="Help" className={cn("w-80 space-y-3 rounded-2xl border border-border bg-card p-4 text-card-foreground", className)} {...props}>
      <h3 className="text-sm font-semibold">{title}</h3>
      <form role="search" onSubmit={(e) => { e.preventDefault(); const t = q.trim(); if (t) onSearch(t); }} className="flex gap-2">
        <input type="search" aria-label="Search help" value={q} onChange={(e) => setQ(e.target.value)} placeholder={placeholder} className="min-h-9 min-w-0 flex-1 rounded-lg border border-border bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
        <button type="submit" disabled={!q.trim()} className="min-h-9 cursor-pointer rounded-lg bg-primary px-3 text-sm font-medium text-primary-foreground disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Search</button>
      </form>
      {suggestions.length > 0 && (
        <ul aria-label="Popular questions" className="space-y-1">
          {suggestions.map((s) => (
            <li key={s}><button type="button" onClick={() => onSuggestion?.(s)} className="min-h-8 w-full cursor-pointer rounded-md px-2 text-left text-xs text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{s}</button></li>
          ))}
        </ul>
      )}
      {browseHref && <a href={browseHref} className="inline-block text-xs font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Browse the help center</a>}
    </section>
  );
});
HelpSearchTeaser.displayName = "HelpSearchTeaser";

export { HelpSearchTeaser };
