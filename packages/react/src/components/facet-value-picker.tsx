"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FacetValue {
  id: string;
  label: string;
  count: number;
}

export interface FacetValuePickerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  facetLabel?: string;
  values?: FacetValue[];
  pageSize?: number;
  onChange?: (selected: string[]) => void;
}

const DEFAULT_VALUES: FacetValue[] = [
  { id: "v-1", label: "Aloe & Co", count: 42 },
  { id: "v-2", label: "Northern", count: 31 },
  { id: "v-3", label: "Khadi Works", count: 18 },
  { id: "v-4", label: "Studio Basics", count: 12 },
  { id: "v-5", label: "Loom & Line", count: 9 },
  { id: "v-6", label: "Fair Thread", count: 6 },
  { id: "v-7", label: "Indigo House", count: 4 },
];

const FacetValuePicker = React.forwardRef<HTMLDivElement, FacetValuePickerProps>(
  (
    {
      className,
      facetLabel = "Brand",
      values = DEFAULT_VALUES,
      pageSize = 4,
      onChange,
      ...props
    },
    ref
  ) => {
    const [query, setQuery] = React.useState("");
    const [selected, setSelected] = React.useState<string[]>([]);
    const [expanded, setExpanded] = React.useState(false);
    const q = query.trim().toLowerCase();
    const filtered = q ? values.filter((v) => v.label.toLowerCase().includes(q)) : values;
    const visible = expanded ? filtered : filtered.slice(0, pageSize);
    const toggle = (id: string) => {
      const next = selected.includes(id) ? selected.filter((s) => s !== id) : [...selected, id];
      setSelected(next);
      onChange?.(next);
    };
    return (
      <div
        ref={ref}
        className={cn(
          "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-5",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <h3 className="font-serif text-lg text-foreground">{facetLabel}</h3>
        <input
          type="search"
          aria-label={`Search ${facetLabel.toLowerCase()} values`}
          placeholder={`Search ${facetLabel.toLowerCase()}...`}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="mt-2 w-full rounded-md border border-border bg-background px-2 py-1.5 text-xs text-foreground placeholder:text-muted-foreground"
        />
        <ul className="mt-2 space-y-1">
          {visible.map((v) => {
            const on = selected.includes(v.id);
            return (
              <li key={v.id}>
                <label className="flex cursor-pointer items-center gap-2 rounded-md px-1 py-1 text-sm transition-colors hover:bg-muted">
                  <input
                    type="checkbox"
                    checked={on}
                    onChange={() => toggle(v.id)}
                    className="h-3.5 w-3.5 accent-current"
                  />
                  <span className="min-w-0 flex-1 truncate text-foreground">{v.label}</span>
                  <span className="shrink-0 text-[11px] tabular-nums text-muted-foreground">{v.count}</span>
                </label>
              </li>
            );
          })}
          {visible.length === 0 ? (
            <li className="px-1 py-2 text-xs text-muted-foreground">
              No {facetLabel.toLowerCase()} matches &ldquo;{query}&rdquo;.
            </li>
          ) : null}
        </ul>
        {filtered.length > pageSize ? (
          <button
            type="button"
            onClick={() => setExpanded((e) => !e)}
            className="mt-1 text-xs font-medium text-primary transition-colors hover:text-primary/80"
          >
            {expanded ? "Show less" : `Show ${filtered.length - pageSize} more`}
          </button>
        ) : null}
      </div>
    );
  }
);
FacetValuePicker.displayName = "FacetValuePicker";

export { FacetValuePicker };
