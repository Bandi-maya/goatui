"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { DsChevronDown } from "./discovery-shared";

export interface FacetValue {
  id: string;
  label: string;
  count?: number;
}

export interface FacetGroupProps {
  title?: string;
  values?: FacetValue[];
  selected?: string[];
  defaultSelected?: string[];
  onChange?: (selected: string[]) => void;
  /** Collapse long lists behind a Show more control. */
  maxVisible?: number;
  className?: string;
}

const DEFAULT_VALUES: FacetValue[] = [
  { id: "react", label: "React", count: 86 },
  { id: "vue", label: "Vue", count: 24 },
  { id: "svelte", label: "Svelte", count: 12 },
  { id: "angular", label: "Angular", count: 9 },
  { id: "solid", label: "Solid", count: 5 },
];

const FacetGroup = React.forwardRef<HTMLFieldSetElement, FacetGroupProps>(
  (
    { title = "Framework", values = DEFAULT_VALUES, selected, defaultSelected = [], onChange, maxVisible = 4, className },
    ref,
  ) => {
    const [inner, setInner] = React.useState<string[]>(defaultSelected);
    const current = selected ?? inner;
    const [expanded, setExpanded] = React.useState(false);

    const toggle = (id: string) => {
      const next = current.includes(id) ? current.filter((v) => v !== id) : [...current, id];
      if (selected === undefined) setInner(next);
      onChange?.(next);
    };

    const shown = expanded ? values : values.slice(0, maxVisible);
    const hiddenCount = values.length - shown.length;

    return (
      <fieldset ref={ref} className={cn("flex flex-col gap-1.5", className)}>
        <legend className="pb-1 text-xs font-semibold text-foreground">{title}</legend>
        {shown.map((v) => {
          const on = current.includes(v.id);
          return (
            <label key={v.id} className="flex cursor-pointer items-center gap-2.5 rounded-md px-1.5 py-1 text-sm hover:bg-accent/60">
              <input
                type="checkbox"
                checked={on}
                onChange={() => toggle(v.id)}
                className="h-3.5 w-3.5 rounded border-input accent-current"
              />
              <span className="min-w-0 flex-1 truncate text-foreground">{v.label}</span>
              {v.count !== undefined ? <span className="text-[11px] text-muted-foreground">{v.count}</span> : null}
            </label>
          );
        })}
        {hiddenCount > 0 ? (
          <button
            type="button"
            onClick={() => setExpanded(true)}
            className="flex items-center gap-1 px-1.5 py-1 text-left text-xs text-muted-foreground hover:text-foreground"
          >
            <DsChevronDown width={11} height={11} /> Show {hiddenCount} more
          </button>
        ) : null}
      </fieldset>
    );
  },
);
FacetGroup.displayName = "FacetGroup";
export { FacetGroup };
