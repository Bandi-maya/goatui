"use client";

import * as React from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { TabBadge, TabPanel, tabFocusRing, tabKeyDown, useTabState, type TabCoreProps } from "../lib/tab-core";

export interface EqualizerTabsProps extends TabCoreProps, Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange"> {
  /** Animate the bars. Set false for a still marker, for example when media is paused. */
  playing?: boolean;
  /** Number of bars on the active tab. */
  bars?: 3 | 4 | 5;
}

const delays = [0, 0.18, 0.36, 0.09, 0.27];

/** Tabs for media sections. The active tab shows animated equalizer bars. Bars stay still with reduced motion or playing=false. */
const EqualizerTabs = React.forwardRef<HTMLDivElement, EqualizerTabsProps>(
  ({ items, value, defaultValue, onValueChange, label = "Tabs", playing = true, bars = 4, className, ...props }, ref) => {
    const { current, select } = useTabState({ items, value, defaultValue, onValueChange });
    const uid = React.useId();
    const list = React.useRef<HTMLDivElement>(null);
    const reduce = useReducedMotion();
    const animate = playing && !reduce;
    const active = items.find((i) => i.value === current);
    return (
      <div ref={ref} className={className} {...props}>
        <style>{`@keyframes goat-eq{0%,100%{transform:scaleY(.3)}50%{transform:scaleY(1)}}`}</style>
        <div ref={list} role="tablist" aria-label={label} className="flex gap-1 border-b border-border" onKeyDown={(e) => tabKeyDown(e, items, current, select, "horizontal", list)}>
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
                className={cn("inline-flex min-h-11 cursor-pointer items-center gap-2 px-4 text-sm font-medium transition-colors disabled:pointer-events-none disabled:opacity-50", on ? "text-foreground" : "text-muted-foreground hover:text-foreground", tabFocusRing)}
              >
                <span aria-hidden data-eq={on ? (animate ? "playing" : "still") : undefined} className={cn("flex h-4 items-end gap-0.5", !on && "hidden")}>
                  {Array.from({ length: bars }, (_, i) => (
                    <span key={i} className="h-full w-0.5 origin-bottom rounded-full bg-primary" style={{ animation: animate ? `goat-eq 0.9s ease-in-out ${delays[i]}s infinite` : undefined, transform: animate ? undefined : `scaleY(${[0.5, 1, 0.7, 0.4, 0.85][i]})` }} />
                  ))}
                </span>
                {t.label}
                {t.badge !== undefined && <TabBadge active={on}>{t.badge}</TabBadge>}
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
EqualizerTabs.displayName = "EqualizerTabs";

export { EqualizerTabs };
