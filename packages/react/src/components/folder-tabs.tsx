"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { TabBadge, TabPanel, tabFocusRing, tabKeyDown, useTabState, type TabCoreProps } from "../lib/tab-core";

export interface FolderTabsProps extends TabCoreProps, Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange"> {
  /** Class for the panel surface. */
  panelClassName?: string;
}

/** Tabs that look like folder dividers: the active tab joins the panel below it. */
const FolderTabs = React.forwardRef<HTMLDivElement, FolderTabsProps>(
  ({ items, value, defaultValue, onValueChange, label = "Tabs", panelClassName, className, ...props }, ref) => {
    const { current, select } = useTabState({ items, value, defaultValue, onValueChange });
    const uid = React.useId();
    const list = React.useRef<HTMLDivElement>(null);
    const active = items.find((i) => i.value === current);
    return (
      <div ref={ref} className={className} {...props}>
        <div ref={list} role="tablist" aria-label={label} className="flex items-end gap-1 px-2" onKeyDown={(e) => tabKeyDown(e, items, current, select, "horizontal", list)}>
          {items.map((t) => {
            const on = t.value === current;
            return (
              <button
                key={t.value}
                type="button"
                role="tab"
                id={`${uid}-tab-${t.value}`}
                data-tab-value={t.value}
                aria-selected={on}
                aria-controls={`${uid}-panel-${t.value}`}
                tabIndex={on ? 0 : -1}
                disabled={t.disabled}
                onClick={() => select(t.value)}
                className={cn(
                  "relative -mb-px inline-flex cursor-pointer items-center rounded-t-xl border px-4 text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50",
                  on ? "z-10 min-h-11 border-border border-b-card bg-card text-foreground" : "min-h-9 border-transparent bg-muted text-muted-foreground hover:text-foreground",
                  tabFocusRing
                )}
              >
                {t.icon && <span className="mr-2 inline-flex" aria-hidden>{t.icon}</span>}
                {t.label}
                {t.badge !== undefined && <TabBadge active={on}>{t.badge}</TabBadge>}
              </button>
            );
          })}
        </div>
        <div className={cn("rounded-xl border border-border bg-card p-4", panelClassName)}>
          {active?.content !== undefined && (
            <TabPanel id={`${uid}-panel-${active.value}`} tabId={`${uid}-tab-${active.value}`} className="mt-0">
              {active.content}
            </TabPanel>
          )}
        </div>
      </div>
    );
  }
);
FolderTabs.displayName = "FolderTabs";

export { FolderTabs };
