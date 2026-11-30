"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { TabBadge, TabPanel, tabFocusRing, tabKeyDown, useTabState, type TabCoreProps } from "../lib/tab-core";

export interface VerticalTabsProps extends TabCoreProps, Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange"> {
  /** Width of the tab column as a Tailwind width class. */
  listClassName?: string;
}

/** A tab column on the left with the panel beside it. Up and Down move between tabs. */
const VerticalTabs = React.forwardRef<HTMLDivElement, VerticalTabsProps>(
  ({ items, value, defaultValue, onValueChange, label = "Tabs", listClassName, className, ...props }, ref) => {
    const { current, select } = useTabState({ items, value, defaultValue, onValueChange });
    const uid = React.useId();
    const list = React.useRef<HTMLDivElement>(null);
    const active = items.find((i) => i.value === current);
    return (
      <div ref={ref} className={cn("flex gap-6", className)} {...props}>
        <div
          ref={list}
          role="tablist"
          aria-label={label}
          aria-orientation="vertical"
          className={cn("flex w-48 shrink-0 flex-col gap-1", listClassName)}
          onKeyDown={(e) => tabKeyDown(e, items, current, select, "vertical", list)}
        >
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
                  "flex min-h-11 cursor-pointer items-center rounded-lg border-l-2 px-3 text-left text-sm font-medium transition-colors disabled:pointer-events-none disabled:opacity-50",
                  on ? "border-primary bg-muted text-foreground" : "border-transparent text-muted-foreground hover:bg-muted/60 hover:text-foreground",
                  tabFocusRing
                )}
              >
                {t.icon && <span className="mr-2 inline-flex" aria-hidden>{t.icon}</span>}
                <span className="flex-1">{t.label}</span>
                {t.badge !== undefined && <TabBadge active={on}>{t.badge}</TabBadge>}
              </button>
            );
          })}
        </div>
        <div className="min-w-0 flex-1">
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
VerticalTabs.displayName = "VerticalTabs";

export { VerticalTabs };
