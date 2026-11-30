"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface FilterFacetOption {
  id: string;
  label: string;
  count?: number;
}

export interface FilterFacet {
  id: string;
  label: string;
  options: FilterFacetOption[];
}

export interface FacetedFilterSidebarProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange" | "title"> {
  facets?: FilterFacet[];
  /** facet id -> selected option ids. */
  selected?: Record<string, string[]>;
  defaultSelected?: Record<string, string[]>;
  onChange?: (selected: Record<string, string[]>) => void;
  title?: string;
  clearLabel?: string;
}

/** Faceted filter sidebar: checkbox option groups with result counts. */
export const FacetedFilterSidebar = React.forwardRef<HTMLElement, FacetedFilterSidebarProps>(function FacetedFilterSidebar(
  { className, facets = [], selected, defaultSelected = {}, onChange, title = "Filters", clearLabel = "Clear all", ...props }, ref
) {
  const [internal, setInternal] = React.useState(defaultSelected);
  const sel = selected ?? internal;

  const commit = (next: Record<string, string[]>) => {
    if (!selected) setInternal(next);
    onChange?.(next);
  };

  const toggle = (facetId: string, optionId: string) => {
    const cur = sel[facetId] ?? [];
    const next = cur.includes(optionId) ? cur.filter((x) => x !== optionId) : [...cur, optionId];
    commit({ ...sel, [facetId]: next });
  };

  const total = Object.values(sel).reduce((n, v) => n + v.length, 0);

  return (
    <aside ref={ref} className={cn("w-full", className)} {...props}>
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold text-foreground">{title}</h2>
        {total > 0 && (
          <button type="button" onClick={() => commit({})} className={cn("rounded text-xs font-medium text-muted-foreground transition-colors hover:text-foreground", FOCUS_RING)}>
            {clearLabel}
          </button>
        )}
      </div>
      <div className="mt-3 divide-y divide-border border-y border-border">
        {facets.map((facet) => (
          <fieldset key={facet.id} className="py-3">
            <legend className="w-full pb-1.5 text-xs font-semibold uppercase tracking-widest text-muted-foreground">{facet.label}</legend>
            <div className="space-y-1">
              {facet.options.map((opt) => {
                const on = (sel[facet.id] ?? []).includes(opt.id);
                return (
                  <label key={opt.id} className="flex min-h-8 cursor-pointer items-center gap-2 rounded-md px-1 text-sm transition-colors hover:bg-muted/60">
                    <input
                      type="checkbox"
                      checked={on}
                      onChange={() => toggle(facet.id, opt.id)}
                      className={cn("size-4 shrink-0 accent-[var(--primary)]", FOCUS_RING)}
                    />
                    <span className="min-w-0 flex-1 truncate text-foreground">{opt.label}</span>
                    {opt.count != null && <span className="shrink-0 text-xs tabular-nums text-muted-foreground">{opt.count}</span>}
                  </label>
                );
              })}
            </div>
          </fieldset>
        ))}
      </div>
    </aside>
  );
});
