"use client";
import * as React from "react";
import { cn } from "../lib/utils";

export interface InboxFilterTab {
  id: string;
  label: string;
  count?: number;
}
export interface InboxFilterTabsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  tabs: InboxFilterTab[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  label?: string;
}

/** Filter tabs for an inbox, each with a count pill. A tablist with arrow keys, Home and End. */
const InboxFilterTabs = React.forwardRef<HTMLDivElement, InboxFilterTabsProps>(
  ({ tabs, value, defaultValue, onValueChange, label = "Filter messages", className, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultValue ?? tabs[0]?.id);
    const cur = value ?? inner;
    const root = React.useRef<HTMLDivElement | null>(null);
    const pick = (id: string) => { setInner(id); onValueChange?.(id); };
    const key = (e: React.KeyboardEvent, i: number) => {
      const n = e.key === "ArrowRight" ? (i + 1) % tabs.length : e.key === "ArrowLeft" ? (i - 1 + tabs.length) % tabs.length : e.key === "Home" ? 0 : e.key === "End" ? tabs.length - 1 : -1;
      if (n < 0) return;
      e.preventDefault();
      pick(tabs[n].id);
      requestAnimationFrame(() => root.current?.querySelector<HTMLButtonElement>(`[data-id="${tabs[n].id}"]`)?.focus());
    };
    return (
      <div ref={(n) => { root.current = n; if (typeof ref === "function") ref(n); else if (ref) ref.current = n; }} role="tablist" aria-label={label} className={cn("flex gap-1 overflow-x-auto border-b border-border", className)} {...props}>
        {tabs.map((t, i) => {
          const on = cur === t.id;
          return (
            <button key={t.id} type="button" role="tab" data-id={t.id} aria-selected={on} tabIndex={on ? 0 : -1} onClick={() => pick(t.id)} onKeyDown={(e) => key(e, i)}
              className={cn("-mb-px flex shrink-0 items-center gap-1.5 border-b-2 px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring", on ? "border-primary font-medium text-foreground" : "border-transparent text-muted-foreground hover:text-foreground")}>
              {t.label}
              {t.count !== undefined ? <span className={cn("rounded-full px-1.5 py-px text-[11px] tabular-nums", on ? "bg-primary/15 text-primary" : "bg-muted text-muted-foreground")}>{t.count}</span> : null}
            </button>
          );
        })}
      </div>
    );
  }
);
InboxFilterTabs.displayName = "InboxFilterTabs";
export { InboxFilterTabs };
