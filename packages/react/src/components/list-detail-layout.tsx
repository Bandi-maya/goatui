"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { useControllable } from "../lib/select-shared";

export interface ListDetailItem {
  id: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  meta?: React.ReactNode;
}

export interface ListDetailLayoutProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect" | "title"> {
  items?: ListDetailItem[];
  selectedId?: string;
  defaultSelectedId?: string;
  onSelect?: (id: string) => void;
  listTitle?: React.ReactNode;
  /** Render the detail pane for the selected item. */
  renderDetail?: (item: ListDetailItem | undefined) => React.ReactNode;
  emptyDetail?: React.ReactNode;
  listWidth?: number; // px on md+
}

/** List-detail page layout (gallery support-inbox-1 generalized): selectable list beside a detail pane. */
export const ListDetailLayout = React.forwardRef<HTMLDivElement, ListDetailLayoutProps>(function ListDetailLayout(
  { className, items = [], selectedId, defaultSelectedId, onSelect, listTitle, renderDetail, emptyDetail = "Select an item", listWidth = 320, ...props }, ref
) {
  const [sel, setSel] = useControllable<string | undefined>(selectedId, defaultSelectedId, onSelect ? (v) => { if (v !== undefined) onSelect(v); } : undefined);
  const current = items.find((i) => i.id === sel);

  return (
    <div ref={ref} className={cn("flex w-full flex-col overflow-hidden md:flex-row", className)} {...props}>
      <div
        className="shrink-0 overflow-y-auto border-b border-border md:border-b-0 md:border-e"
        style={{ ["--list-w" as never]: `${listWidth}px` }}
      >
        <div className="md:w-[var(--list-w)]">
          {listTitle && <h2 className="border-b border-border px-4 py-3 text-sm font-semibold text-foreground">{listTitle}</h2>}
          <ul role="listbox" aria-label={typeof listTitle === "string" ? listTitle : "Items"} className="divide-y divide-border">
            {items.map((item) => {
              const active = item.id === sel;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={active}
                    onClick={() => setSel(item.id)}
                    className={cn(
                      "flex w-full flex-col gap-0.5 px-4 py-3 text-left transition-colors",
                      FOCUS_RING,
                      active ? "bg-muted" : "hover:bg-muted/60"
                    )}
                  >
                    <span className="flex items-center justify-between gap-2">
                      <span className={cn("truncate text-sm", active ? "font-semibold text-foreground" : "font-medium text-foreground")}>{item.title}</span>
                      {item.meta && <span className="shrink-0 text-xs text-muted-foreground">{item.meta}</span>}
                    </span>
                    {item.subtitle && <span className="truncate text-xs text-muted-foreground">{item.subtitle}</span>}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
      <div className="min-w-0 flex-1 overflow-y-auto p-4 sm:p-6">
        {current && renderDetail ? renderDetail(current) : (
          <div className="flex h-full min-h-32 items-center justify-center text-sm text-muted-foreground">{emptyDetail}</div>
        )}
      </div>
    </div>
  );
});
