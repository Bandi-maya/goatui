"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { TabBadge, TabPanel, tabFocusRing, tabKeyDown, useTabState, type TabCoreProps } from "../lib/tab-core";

export interface UnderlineTabsProps extends TabCoreProps, Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange"> {
  /** Stretch tabs to share the full width. */
  fullWidth?: boolean;
}

/** Text tabs with an indicator that slides under the active tab. */
const UnderlineTabs = React.forwardRef<HTMLDivElement, UnderlineTabsProps>(
  ({ items, value, defaultValue, onValueChange, label = "Tabs", fullWidth, className, ...props }, ref) => {
    const { current, select } = useTabState({ items, value, defaultValue, onValueChange });
    const uid = React.useId();
    const list = React.useRef<HTMLDivElement>(null);
    const reduce = useReducedMotion();
    const active = items.find((i) => i.value === current);
    return (
      <div ref={ref} className={className} {...props}>
        <div
          ref={list}
          role="tablist"
          aria-label={label}
          aria-orientation="horizontal"
          className="flex border-b border-border"
          onKeyDown={(e) => tabKeyDown(e, items, current, select, "horizontal", list)}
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
                  "relative inline-flex min-h-11 cursor-pointer items-center justify-center px-4 text-sm font-medium transition-colors disabled:pointer-events-none disabled:opacity-50",
                  fullWidth && "flex-1",
                  on ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                  tabFocusRing
                )}
              >
                {t.icon && <span className="mr-2 inline-flex" aria-hidden>{t.icon}</span>}
                {t.label}
                {t.badge !== undefined && <TabBadge active={on}>{t.badge}</TabBadge>}
                {on && (
                  <motion.span
                    layoutId={`${uid}-underline`}
                    className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-primary"
                    transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 500, damping: 40 }}
                  />
                )}
              </button>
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
UnderlineTabs.displayName = "UnderlineTabs";

export { UnderlineTabs };
