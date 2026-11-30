"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ScopedHelpSearchProps extends Omit<React.HTMLAttributes<HTMLElement>, "onSelect" | "onSubmit"> {
  /** Path of the section being browsed. The last crumb scopes the search. */
  path: string[];
  /** Called with the crumb index when a crumb is pressed. */
  onCrumb?: (index: number) => void;
  /** Called with the query and the scope when Enter is pressed. */
  onSearchScope?: (query: string, scope: string) => void;
}

/** A help center breadcrumb with a search box beside it. The box is scoped to the last crumb and says so, and the crumbs shrink onto a second line on narrow screens. */
const ScopedHelpSearch = React.forwardRef<HTMLElement, ScopedHelpSearchProps>(({ path, onCrumb, onSearchScope, className, ...props }, ref) => {
  const [q, setQ] = React.useState("");
  const scope = path[path.length - 1] ?? "Help";
  return (
    <nav ref={ref} aria-label="Help center" className={cn("flex w-[40rem] max-w-full flex-wrap items-center gap-x-4 gap-y-2", className)} {...props}>
      <ol className="m-0 flex min-w-0 list-none flex-wrap items-center gap-1 p-0 text-sm">
        {path.map((c, i) => {
          const last = i === path.length - 1;
          return (
            <li key={i} className="flex items-center gap-1">
              {i > 0 && <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="text-muted-foreground"><path d="M6 3.500 10.500 8 6 12.500" /></svg>}
              {last ? <span aria-current="page" className="px-2 font-semibold text-foreground">{c}</span> : <button type="button" onClick={() => onCrumb?.(i)} className="inline-flex h-11 items-center rounded-full px-2 text-muted-foreground transition-transform duration-100 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [@media(hover:hover)]:hover:text-foreground">{c}</button>}
            </li>
          );
        })}
      </ol>
      <form role="search" onSubmit={(e) => { e.preventDefault(); if (q.trim()) onSearchScope?.(q.trim(), scope); }} className="min-w-0 flex-1 basis-52">
        <input type="search" aria-label={"Search in " + scope} placeholder={"Search in " + scope} value={q} onChange={(e) => setQ(e.target.value)} className="h-11 w-full min-w-0 rounded-full border border-border bg-background px-4 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
      </form>
    </nav>
  );
});
ScopedHelpSearch.displayName = "ScopedHelpSearch";
export { ScopedHelpSearch };
