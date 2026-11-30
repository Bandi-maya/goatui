"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { SearchEntry } from "./search-types";

export interface SearchChipSuggestProps extends Omit<React.HTMLAttributes<HTMLFormElement>, "onSubmit" | "onChange"> {
  suggestions: readonly SearchEntry[];
  /** Called with the query on submit or when a chip is chosen. */
  onSearch?: (query: string) => void;
  placeholder?: string;
}

/** Search field with suggestion chips underneath. Chips narrow as you type, and one press fills and submits. */
const SearchChipSuggest = React.forwardRef<HTMLFormElement, SearchChipSuggestProps>(({ suggestions, onSearch, placeholder = "Search", className, ...props }, ref) => {
  const [q, setQ] = React.useState("");
  const list = suggestions.filter((s) => s.label.toLowerCase().includes(q.trim().toLowerCase())).slice(0, 6);
  return (
    <form ref={ref} role="search" onSubmit={(e) => { e.preventDefault(); onSearch?.(q); }} className={cn("flex flex-col gap-2", className)} {...props}>
      <input type="search" aria-label={placeholder} value={q} placeholder={placeholder} onChange={(e) => setQ(e.target.value)} className="h-11 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
      <ul className="flex flex-wrap gap-1.5" aria-label="Suggestions">
        {list.map((s) => (
          <li key={s.id}>
            <button type="button" onClick={() => { setQ(s.label); onSearch?.(s.label); }} className="inline-flex h-9 items-center rounded-full border border-border bg-card px-3 text-sm text-foreground transition-colors hover:bg-muted active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              {s.label}
            </button>
          </li>
        ))}
      </ul>
    </form>
  );
});
SearchChipSuggest.displayName = "SearchChipSuggest";

export { SearchChipSuggest };
