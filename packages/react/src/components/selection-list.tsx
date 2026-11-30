"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/use-controllable";
import { CheckIcon } from "../lib/icons";

export interface SelectionItem {
  id: string;
  title: string;
  subtitle?: string;
}

export interface SelectionListProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  items: readonly SelectionItem[];
  value?: readonly string[];
  defaultValue?: readonly string[];
  onValueChange?: (ids: readonly string[]) => void;
  /** Actions shown in the bar once something is selected. */
  actions?: readonly { label: string; onRun: (ids: readonly string[]) => void }[];
}

/** Multi-select list. Selecting a row opens a bar with the count, select all, clear and your bulk actions. */
const SelectionList = React.forwardRef<HTMLDivElement, SelectionListProps>(({ items, value, defaultValue = [], onValueChange, actions = [], className, ...props }, ref) => {
  const [sel, setSel] = useControllable<readonly string[]>(value, defaultValue, onValueChange);
  const toggle = (id: string) => setSel(sel.includes(id) ? sel.filter((s) => s !== id) : [...sel, id]);
  const all = sel.length === items.length;
  return (
    <div ref={ref} className={cn("rounded-md border border-border bg-card", className)} {...props}>
      {sel.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 border-b border-border bg-muted px-3 py-2" role="toolbar" aria-label="Selection actions">
          <span aria-live="polite" className="mr-auto text-sm tabular-nums text-foreground">{sel.length} selected</span>
          <button type="button" onClick={() => setSel(all ? [] : items.map((i) => i.id))} className="h-9 rounded-md px-2 text-xs text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{all ? "Select none" : "Select all"}</button>
          {actions.map((a) => <button key={a.label} type="button" onClick={() => a.onRun(sel)} className="h-9 rounded-md bg-primary px-3 text-xs font-medium text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{a.label}</button>)}
        </div>
      )}
      <ul role="listbox" aria-multiselectable className="divide-y divide-border">
        {items.map((i) => {
          const on = sel.includes(i.id);
          return (
            <li key={i.id} role="option" aria-selected={on}>
              <button type="button" onClick={() => toggle(i.id)} className={cn("flex min-h-12 w-full items-center gap-3 px-3 py-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring", on ? "bg-muted" : "hover:bg-muted/60")}>
                <span aria-hidden className={cn("flex h-5 w-5 shrink-0 items-center justify-center rounded-sm border", on ? "border-primary bg-primary text-primary-foreground" : "border-input bg-background")}>{on && <CheckIcon className="h-3.5 w-3.5" />}</span>
                <span className="min-w-0"><span className="block truncate text-sm font-medium text-foreground">{i.title}</span>{i.subtitle && <span className="block truncate text-xs text-muted-foreground">{i.subtitle}</span>}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
});
SelectionList.displayName = "SelectionList";

export { SelectionList };
