"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckBox, FOCUS_RING } from "./check-box";

export interface CheckListItem {
  value: string;
  label: React.ReactNode;
  disabled?: boolean;
}

export interface CheckListProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  items: readonly CheckListItem[];
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
  /** Show a select-all row with an indeterminate state. Default true. */
  selectAll?: boolean;
  /** Label for the select-all row when nothing is selected. */
  selectAllLabel?: string;
  /** Shift-click selects the range from the last toggled item. Default true. */
  rangeSelect?: boolean;
}

/** A list of checkboxes with select-all (mixed state) and shift-click range selection. */
const CheckList = React.forwardRef<HTMLDivElement, CheckListProps>(
  (
    { items, value, defaultValue = [], onValueChange, selectAll = true, selectAllLabel = "Select all", rangeSelect = true, className, ...props },
    ref
  ) => {
    const [inner, setInner] = React.useState<string[]>(defaultValue);
    const selected = value ?? inner;
    const anchor = React.useRef<number | null>(null);
    const commit = (next: string[]) => {
      if (value === undefined) setInner(next);
      onValueChange?.(next);
    };
    const enabled = items.filter((i) => !i.disabled);
    const all = enabled.length > 0 && enabled.every((i) => selected.includes(i.value));
    const some = selected.length > 0 && !all;

    const click = (index: number, shift: boolean) => {
      const set = new Set(selected);
      if (rangeSelect && shift && anchor.current !== null) {
        const [a, b] = [Math.min(anchor.current, index), Math.max(anchor.current, index)];
        for (let k = a; k <= b; k++) if (!items[k].disabled) set.add(items[k].value);
      } else {
        const v = items[index].value;
        if (set.has(v)) set.delete(v);
        else set.add(v);
        anchor.current = index;
      }
      commit(items.filter((i) => set.has(i.value)).map((i) => i.value));
    };

    return (
      <div ref={ref} role="group" className={cn("w-full max-w-xs overflow-hidden rounded-xl border border-border bg-card", className)} {...props}>
        {selectAll && (
          <button
            type="button"
            role="checkbox"
            aria-checked={all ? true : some ? "mixed" : false}
            onClick={() => commit(all ? [] : enabled.map((i) => i.value))}
            className={cn("flex min-h-11 w-full items-center gap-3 border-b border-border px-3 text-left text-sm font-medium text-foreground", FOCUS_RING)}
          >
            <CheckBox on={all} mixed={some} />
            <span>{selected.length ? `${selected.length} selected` : selectAllLabel}</span>
          </button>
        )}
        {items.map((it, i) => {
          const on = selected.includes(it.value);
          return (
            <button
              key={it.value}
              type="button"
              role="checkbox"
              aria-checked={on}
              disabled={it.disabled}
              onClick={(e) => click(i, e.shiftKey)}
              className={cn(
                "flex min-h-11 w-full items-center gap-3 px-3 text-left text-sm transition-colors duration-100 disabled:cursor-not-allowed disabled:opacity-50",
                FOCUS_RING,
                on ? "bg-muted text-foreground" : "text-muted-foreground hover:bg-muted/50"
              )}
            >
              <CheckBox on={on} />
              <span className="truncate">{it.label}</span>
            </button>
          );
        })}
      </div>
    );
  }
);
CheckList.displayName = "CheckList";

export { CheckList };
