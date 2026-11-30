"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { DsX } from "./discovery-shared";

export interface FilterChip {
  id: string;
  label: string;
  count?: number;
}

export interface FilterChipBarProps {
  chips?: FilterChip[];
  active?: string[];
  defaultActive?: string[];
  onToggle?: (id: string, active: string[]) => void;
  /** Show a clear-all control when anything is active. */
  clearLabel?: string;
  className?: string;
}

const DEFAULT_CHIPS: FilterChip[] = [
  { id: "docs", label: "Docs", count: 42 },
  { id: "components", label: "Components", count: 128 },
  { id: "blocks", label: "Blocks", count: 64 },
  { id: "templates", label: "Templates", count: 12 },
];

const FilterChipBar = React.forwardRef<HTMLDivElement, FilterChipBarProps>(
  ({ chips = DEFAULT_CHIPS, active, defaultActive = [], onToggle, clearLabel = "Clear", className }, ref) => {
    const [inner, setInner] = React.useState<string[]>(defaultActive);
    const current = active ?? inner;

    const toggle = (id: string) => {
      const next = current.includes(id) ? current.filter((c) => c !== id) : [...current, id];
      if (active === undefined) setInner(next);
      onToggle?.(id, next);
    };
    const clear = () => {
      if (active === undefined) setInner([]);
      onToggle?.("", []);
    };

    return (
      <div ref={ref} role="group" aria-label="Filters" className={cn("flex flex-wrap items-center gap-1.5", className)}>
        {chips.map((chip) => {
          const on = current.includes(chip.id);
          return (
            <button
              key={chip.id}
              type="button"
              aria-pressed={on}
              onClick={() => toggle(chip.id)}
              className={cn(
                "flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium transition-colors",
                on
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-background text-foreground hover:bg-accent",
              )}
            >
              {chip.label}
              {chip.count !== undefined ? (
                <span className={cn("rounded-full px-1 text-[10px]", on ? "bg-primary-foreground/20" : "bg-muted text-muted-foreground")}>
                  {chip.count}
                </span>
              ) : null}
              {on ? <DsX width={10} height={10} /> : null}
            </button>
          );
        })}
        {current.length > 0 ? (
          <button type="button" onClick={clear} className="px-1.5 text-xs text-muted-foreground underline underline-offset-2 hover:text-foreground">
            {clearLabel}
          </button>
        ) : null}
      </div>
    );
  },
);
FilterChipBar.displayName = "FilterChipBar";
export { FilterChipBar };
