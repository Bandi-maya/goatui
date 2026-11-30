"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { TabBadge, TabPanel, tabFocusRing, tabKeyDown, useTabState, type TabCoreProps } from "../lib/tab-core";

export type PillTabsAppearance = "pill" | "capsule" | "soft" | "segmented";

const look: Record<PillTabsAppearance, { track: string; slider: string; on: string; off: string; radius: string }> = {
  pill: { track: "bg-muted", slider: "bg-primary", on: "text-primary-foreground", off: "text-muted-foreground hover:text-foreground", radius: "rounded-full" },
  capsule: { track: "border border-border bg-transparent", slider: "bg-primary/15 ring-1 ring-primary/40", on: "text-primary", off: "text-muted-foreground hover:text-foreground", radius: "rounded-full" },
  soft: { track: "bg-transparent", slider: "bg-primary/10", on: "text-primary", off: "text-muted-foreground hover:bg-muted/60 hover:text-foreground", radius: "rounded-lg" },
  segmented: { track: "bg-muted", slider: "bg-background shadow-sm", on: "text-foreground", off: "text-muted-foreground hover:text-foreground", radius: "rounded-lg" },
};

export interface PillTabsProps extends TabCoreProps, Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange"> {
  size?: "sm" | "md";
  /** Look of the track and the moving indicator. */
  appearance?: PillTabsAppearance;
  /** Show only the icons. Labels stay available to screen readers. */
  iconOnly?: boolean;
  /** Stretch the list to the full width. */
  fullWidth?: boolean;
}

/** Tabs in a rounded track with a pill that glides to the active tab. */
const PillTabs = React.forwardRef<HTMLDivElement, PillTabsProps>(
  ({ items, value, defaultValue, onValueChange, label = "Tabs", size = "md", appearance = "pill", iconOnly, fullWidth, className, ...props }, ref) => {
    const { current, select } = useTabState({ items, value, defaultValue, onValueChange });
    const uid = React.useId();
    const list = React.useRef<HTMLDivElement>(null);
    const reduce = useReducedMotion();
    const active = items.find((i) => i.value === current);
    const lk = look[appearance];
    return (
      <div ref={ref} className={className} {...props}>
        <div
          ref={list}
          role="tablist"
          aria-label={label}
          aria-orientation="horizontal"
          className={cn("inline-flex gap-1 p-1", lk.radius, lk.track, fullWidth && "flex w-full")}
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
                  cn("relative inline-flex cursor-pointer items-center justify-center font-medium transition-colors disabled:pointer-events-none disabled:opacity-50",
                  size === "sm" ? "min-h-8 px-3 text-xs" : "min-h-10 px-4 text-sm",
                  fullWidth && "flex-1",
                  lk.radius,
                  on ? lk.on : lk.off,
                  tabFocusRing
                ))}
              >
                {on && (
                  <motion.span
                    layoutId={`${uid}-pill`}
                    className={cn("absolute inset-0", lk.radius, lk.slider)}
                    transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 450, damping: 36 }}
                  />
                )}
                <span className="relative inline-flex items-center">
                  {t.icon && <span className={cn("inline-flex", !iconOnly && "mr-2")} aria-hidden>{t.icon}</span>}
                  <span className={iconOnly && t.icon ? "sr-only" : undefined}>{t.label}</span>
                  {t.badge !== undefined && <TabBadge active={false}>{t.badge}</TabBadge>}
                </span>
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
PillTabs.displayName = "PillTabs";

export { PillTabs };
