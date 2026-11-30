"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { PinIcon } from "../lib/geo";

export interface AddressSuggestion { id: string; primary: string; secondary?: string }

export interface AddressAutocompleteListProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect" | "onChange"> {
  value: string;
  onValueChange: (value: string) => void;
  suggestions: AddressSuggestion[];
  onSelect: (suggestion: AddressSuggestion) => void;
  /** Accessible name of the input. Required. */
  label: string;
  loading?: boolean;
  placeholder?: string;
  /** Shown when there is text but no suggestions and loading is false. */
  emptyText?: string;
}

function Highlight({ text, query }: { text: string; query: string }) {
  const q = query.trim();
  const i = q ? text.toLowerCase().indexOf(q.toLowerCase()) : -1;
  if (i < 0) return <>{text}</>;
  return <>{text.slice(0, i)}<strong className="font-semibold">{text.slice(i, i + q.length)}</strong>{text.slice(i + q.length)}</>;
}

/** Address search box with a suggestion list. Arrow keys move through the list, Enter picks, Escape closes. The matched text is bold. Supply the suggestions from your own geocoder. */
export function AddressAutocompleteList({ value, onValueChange, suggestions, onSelect, label, loading = false, placeholder = "Search address", emptyText = "No matches", className, ...props }: AddressAutocompleteListProps) {
  const uid = React.useId();
  const listId = `${uid}-list`;
  const [open, setOpen] = React.useState(false);
  const [active, setActive] = React.useState(-1);
  const hasText = value.trim().length > 0;
  const showList = open && hasText;
  const opt = (i: number) => `${uid}-o${i}`;

  const pick = (s: AddressSuggestion) => { onSelect(s); setOpen(false); setActive(-1); };
  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setOpen(true); setActive((a) => (suggestions.length ? (a + 1) % suggestions.length : -1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setOpen(true); setActive((a) => (suggestions.length ? (a <= 0 ? suggestions.length - 1 : a - 1) : -1)); }
    else if (e.key === "Enter" && open && active >= 0 && suggestions[active]) { e.preventDefault(); pick(suggestions[active]); }
    else if (e.key === "Escape" && open) { e.preventDefault(); setOpen(false); setActive(-1); }
  };

  return (
    <div className={cn("relative", className)} {...props}>
      <input
        type="text" role="combobox" aria-label={label} aria-expanded={showList} aria-controls={listId} aria-autocomplete="list" aria-activedescendant={active >= 0 && showList ? opt(active) : undefined}
        autoComplete="off" value={value} placeholder={placeholder}
        onChange={(e) => { onValueChange(e.target.value); setOpen(true); setActive(-1); }}
        onFocus={() => setOpen(true)} onBlur={() => setOpen(false)} onKeyDown={onKeyDown}
        className="min-h-11 w-full rounded-lg border border-border bg-background px-3 text-sm focus-visible:outline-2 focus-visible:outline-ring"
      />
      <ul id={listId} role="listbox" aria-label={`${label} suggestions`} hidden={!showList} className="absolute z-10 mt-1 max-h-72 w-full overflow-auto rounded-xl border border-border bg-popover p-1 text-popover-foreground shadow-lg">
        {suggestions.map((s, i) => (
          <li key={s.id} id={opt(i)} role="option" aria-selected={i === active} onMouseDown={(e) => e.preventDefault()} onClick={() => pick(s)} onMouseEnter={() => setActive(i)} className={cn("flex min-h-11 cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-sm", i === active && "bg-muted")}>
            <PinIcon className="shrink-0 text-muted-foreground" />
            <span className="min-w-0"><span className="block truncate"><Highlight text={s.primary} query={value} /></span>{s.secondary && <span className="block truncate text-xs text-muted-foreground">{s.secondary}</span>}</span>
          </li>
        ))}
        {suggestions.length === 0 && <li role="presentation" className="px-3 py-3 text-sm text-muted-foreground">{loading ? "Searching..." : emptyText}</li>}
      </ul>
      <p role="status" className="sr-only">{!hasText ? "" : loading ? "Searching" : `${suggestions.length} ${suggestions.length === 1 ? "suggestion" : "suggestions"}`}</p>
    </div>
  );
}
