"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon } from "../lib/icons";
import { TabPanel, tabFocusRing, tabKeyDown, useTabState, type TabCoreProps } from "../lib/tab-core";

export interface StepTabsProps extends TabCoreProps, Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange"> {
  /** Lock steps after the current one until the earlier ones are visited. */
  linear?: boolean;
  /** Values of steps marked complete. Steps before the active one count as complete when omitted. */
  completed?: readonly string[];
}

/** Numbered tabs for a checkout-style flow. Completed steps show a tick. In linear mode later steps stay locked. */
const StepTabs = React.forwardRef<HTMLDivElement, StepTabsProps>(
  ({ items, value, defaultValue, onValueChange, label = "Steps", linear, completed, className, ...props }, ref) => {
    const { current, select } = useTabState({ items, value, defaultValue, onValueChange });
    const uid = React.useId();
    const list = React.useRef<HTMLDivElement>(null);
    const at = items.findIndex((i) => i.value === current);
    const steps = items.map((t, i) => ({ ...t, disabled: t.disabled || (linear && i > at + 1 && !completed?.includes(t.value)) }));
    const active = items[at];
    return (
      <div ref={ref} className={className} {...props}>
        <div ref={list} role="tablist" aria-label={label} className="flex items-center" onKeyDown={(e) => tabKeyDown(e, steps, current, select, "horizontal", list)}>
          {steps.map((t, i) => {
            const on = t.value === current;
            const done = completed ? completed.includes(t.value) : i < at;
            return (
              <React.Fragment key={t.value}>
                {i > 0 && <span aria-hidden className={cn("h-px flex-1", done || i <= at ? "bg-primary" : "bg-border")} />}
                <button
                  type="button"
                  role="tab"
                  id={`${uid}-tab-${t.value}`}
                  data-tab-value={t.value}
                  data-complete={done || undefined}
                  aria-selected={on}
                  aria-controls={`${uid}-panel-${t.value}`}
                  tabIndex={on ? 0 : -1}
                  disabled={t.disabled}
                  onClick={() => select(t.value)}
                  className={cn("flex min-h-11 cursor-pointer items-center gap-2 rounded-lg px-2 text-sm font-medium disabled:pointer-events-none disabled:opacity-50", on ? "text-foreground" : "text-muted-foreground", tabFocusRing)}
                >
                  <span aria-hidden className={cn("grid size-7 place-items-center rounded-full border text-xs transition-colors", done ? "border-transparent bg-primary text-primary-foreground" : on ? "border-primary text-primary" : "border-border")}>
                    {done ? <CheckIcon className="size-3.5" /> : i + 1}
                  </span>
                  <span className="hidden sm:inline">{t.label}</span>
                  <span className="sr-only sm:hidden">{t.label}</span>
                </button>
              </React.Fragment>
            );
          })}
        </div>
        {active?.content !== undefined && (
          <TabPanel id={`${uid}-panel-${active.value}`} tabId={`${uid}-tab-${active.value}`}>
            {active.content}
          </TabPanel>
        )}
      </div>
    );
  }
);
StepTabs.displayName = "StepTabs";

export { StepTabs };
