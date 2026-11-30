"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { XIcon } from "../lib/icons";
import { TabPanel, tabFocusRing, tabKeyDown, useTabState, type TabCoreProps, type TabItem } from "../lib/tab-core";

export interface ClosableTabsProps extends TabCoreProps, Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange"> {
  /** Called when the close button or the Delete key is used. The parent removes the item. */
  onClose?: (value: string) => void;
  /** When set, a plus button appears after the last tab. */
  onAdd?: () => void;
  addLabel?: string;
}

/** Editor-style tabs. Each tab can be closed, and a plus button can add one. Items are owned by the parent. */
const ClosableTabs = React.forwardRef<HTMLDivElement, ClosableTabsProps>(
  ({ items, value, defaultValue, onValueChange, label = "Open files", onClose, onAdd, addLabel = "New tab", className, ...props }, ref) => {
    const { current, select } = useTabState({ items, value, defaultValue, onValueChange });
    const uid = React.useId();
    const list = React.useRef<HTMLDivElement>(null);
    const active: TabItem | undefined = items.find((i) => i.value === current) ?? items[0];
    const closeAt = (t: TabItem) => {
      const i = items.findIndex((x) => x.value === t.value);
      if (t.value === current) {
        const neighbour = items[i + 1] ?? items[i - 1];
        if (neighbour) select(neighbour.value);
      }
      onClose?.(t.value);
    };
    return (
      <div ref={ref} className={className} {...props}>
        <div className="flex items-end border-b border-border">
          <div
            ref={list}
            role="tablist"
            aria-label={label}
            className="flex min-w-0 overflow-x-auto"
            onKeyDown={(e) => tabKeyDown(e, items, current, select, "horizontal", list)}
          >
            {items.map((t) => {
              const on = t.value === active?.value;
              return (
                <div
                  key={t.value}
                  role="presentation"
                  className={cn(
                    "group flex shrink-0 items-center rounded-t-lg border border-b-0 text-sm",
                    on ? "border-border bg-background text-foreground" : "border-transparent text-muted-foreground hover:bg-muted/60"
                  )}
                >
                  <button
                    type="button"
                    role="tab"
                    id={`${uid}-tab-${t.value}`}
                    data-tab-value={t.value}
                    aria-selected={on}
                    aria-controls={`${uid}-panel-${t.value}`}
                    tabIndex={on ? 0 : -1}
                    onClick={() => select(t.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Delete" && onClose) closeAt(t);
                    }}
                    className={cn("min-h-10 cursor-pointer rounded-t-lg py-1 pl-3 pr-1 font-medium", tabFocusRing)}
                  >
                    {t.label}
                  </button>
                  {onClose && (
                    <button
                      type="button"
                      aria-hidden="true"
                      aria-label={`Close ${typeof t.label === "string" ? t.label : t.value}`}
                      tabIndex={-1}
                      onClick={() => closeAt(t)}
                      className={cn("mr-1 grid size-6 place-items-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground", tabFocusRing)}
                    >
                      <XIcon className="size-3.5" />
                    </button>
                  )}
                </div>
              );
            })}
          </div>
          {onAdd && (
            <button
              type="button"
              aria-label={addLabel}
              onClick={onAdd}
              className={cn("ml-1 mb-1 grid size-8 shrink-0 place-items-center rounded-md text-lg leading-none text-muted-foreground hover:bg-muted hover:text-foreground", tabFocusRing)}
            >
              <span aria-hidden>+</span>
            </button>
          )}
        </div>
        {active?.content !== undefined ? (
          <TabPanel id={`${uid}-panel-${active.value}`} tabId={`${uid}-tab-${active.value}`}>
            {active.content}
          </TabPanel>
        ) : (
          items.length === 0 && <p className="mt-4 text-sm text-muted-foreground">No tabs open.</p>
        )}
      </div>
    );
  }
);
ClosableTabs.displayName = "ClosableTabs";

export { ClosableTabs };
