"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { SearchIcon, XSmallIcon, useControllable } from "../lib/select-shared";
import { useOutsidePress } from "../lib/use-dismiss";

export interface SearchSuggestion {
  id: string;
  label: string;
  hint?: string;
}

export interface SearchBarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect" | "onSubmit"> {
  query?: string;
  defaultQuery?: string;
  onQueryChange?: (query: string) => void;
  onSubmit?: (query: string) => void;
  suggestions?: SearchSuggestion[];
  onSelect?: (id: string) => void;
  loading?: boolean;
  placeholder?: string;
}

/** Search bar with clear button and a suggestions listbox. Migration of gallery prim SearchInput + suggestion dropdown. */
export const SearchBar = React.forwardRef<HTMLDivElement, SearchBarProps>(function SearchBar(
  { className, query, defaultQuery = "", onQueryChange, onSubmit, suggestions = [], onSelect, loading = false, placeholder = "Search...", ...props }, ref
) {
  const [q, setQ] = useControllable<string>(query, defaultQuery, onQueryChange);
  const [open, setOpen] = React.useState(false);
  const [active, setActive] = React.useState(0);
  const rootRef = React.useRef<HTMLDivElement | null>(null);
  useOutsidePress(rootRef, open, () => setOpen(false));

  const showSug = open && suggestions.length > 0;
  const listboxId = React.useId();

  const pick = (id: string) => {
    onSelect?.(id);
    setOpen(false);
  };

  return (
    <div
      ref={(node) => {
        rootRef.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) ref.current = node;
      }}
      className={cn("relative w-full", className)}
      {...props}
    >
      <div className="pointer-events-none absolute left-3.5 top-1/2 flex -translate-y-1/2 items-center justify-center text-muted-foreground">
        <SearchIcon className="size-4" />
      </div>
      <input
        type="text"
        role="combobox"
        aria-expanded={showSug}
        aria-controls={showSug ? listboxId : undefined}
        aria-autocomplete="list"
        value={q}
        onChange={(e) => { setQ(e.target.value); setOpen(true); setActive(0); }}
        onFocus={() => setOpen(true)}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown" && showSug) { e.preventDefault(); setActive((a) => Math.min(a + 1, suggestions.length - 1)); }
          else if (e.key === "ArrowUp" && showSug) { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
          else if (e.key === "Enter") {
            if (showSug && suggestions[active]) { e.preventDefault(); pick(suggestions[active].id); }
            else onSubmit?.(q);
          } else if (e.key === "Escape") { setOpen(false); }
        }}
        placeholder={placeholder}
        className={cn("h-10 w-full rounded-[10px] border border-border bg-muted/50 ps-10 pe-10 text-sm text-foreground placeholder:text-muted-foreground", FOCUS_RING)}
      />
      <div className="absolute right-3 top-1/2 flex -translate-y-1/2 items-center gap-1.5">
        {loading ? (
          <span className="size-3.5 animate-spin rounded-full border-2 border-muted-foreground/40 border-t-muted-foreground" aria-label="Loading" />
        ) : q.length > 0 ? (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => { setQ(""); setOpen(false); }}
            className={cn("rounded-md p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground", FOCUS_RING)}
          >
            <XSmallIcon />
          </button>
        ) : null}
      </div>
      {showSug && (
        <ul role="listbox" id={listboxId} aria-label="Suggestions" className="absolute z-20 mt-1 w-full overflow-hidden rounded-lg border border-border bg-popover py-1 shadow-md">
          {suggestions.map((sug, i) => (
            <li key={sug.id}>
              <button
                type="button"
                role="option"
                aria-selected={i === active}
                onMouseEnter={() => setActive(i)}
                onClick={() => pick(sug.id)}
                className={cn("flex w-full items-center justify-between gap-2 px-3 py-2 text-left text-sm", FOCUS_RING, i === active ? "bg-muted text-foreground" : "text-foreground")}
              >
                <span className="truncate">{sug.label}</span>
                {sug.hint && <span className="shrink-0 text-xs text-muted-foreground">{sug.hint}</span>}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
});
