"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Chevron } from "../lib/use-dismiss";
import { TabPanel, tabFocusRing, tabKeyDown, useTabState, type TabCoreProps } from "../lib/tab-core";

export interface ScrollableTabsProps extends TabCoreProps, Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange"> {
  /** Pixels scrolled by each arrow press. */
  scrollStep?: number;
}

/** A long row of tabs that scrolls sideways. Arrow buttons appear only when there is more to see. */
const ScrollableTabs = React.forwardRef<HTMLDivElement, ScrollableTabsProps>(
  ({ items, value, defaultValue, onValueChange, label = "Tabs", scrollStep = 200, className, ...props }, ref) => {
    const { current, select } = useTabState({ items, value, defaultValue, onValueChange });
    const uid = React.useId();
    const list = React.useRef<HTMLDivElement>(null);
    const [edges, setEdges] = React.useState({ start: false, end: false });
    const measure = React.useCallback(() => {
      const el = list.current;
      if (!el) return;
      setEdges({ start: el.scrollLeft > 1, end: el.scrollLeft + el.clientWidth < el.scrollWidth - 1 });
    }, []);
    React.useEffect(() => {
      measure();
      window.addEventListener("resize", measure);
      return () => window.removeEventListener("resize", measure);
    }, [measure, items.length]);
    React.useEffect(() => {
      list.current?.querySelector<HTMLElement>('[aria-selected="true"]')?.scrollIntoView?.({ block: "nearest", inline: "nearest" });
    }, [current]);
    const by = (dir: 1 | -1) => list.current?.scrollBy?.({ left: dir * scrollStep, behavior: "smooth" });
    const active = items.find((i) => i.value === current);
    const arrow = "absolute top-0 z-10 grid h-11 w-9 place-items-center bg-background text-foreground " + tabFocusRing;
    return (
      <div ref={ref} className={className} {...props}>
        <div className="relative border-b border-border">
          {edges.start && (
            <button type="button" aria-label="Scroll tabs left" onClick={() => by(-1)} className={cn(arrow, "left-0")}>
              <Chevron dir="left" />
            </button>
          )}
          <div
            ref={list}
            role="tablist"
            aria-label={label}
            onScroll={measure}
            className="flex overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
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
                    "min-h-11 shrink-0 cursor-pointer border-b-2 px-4 text-sm font-medium transition-colors disabled:pointer-events-none disabled:opacity-50",
                    on ? "border-primary text-foreground" : "border-transparent text-muted-foreground hover:text-foreground",
                    tabFocusRing
                  )}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
          {edges.end && (
            <button type="button" aria-label="Scroll tabs right" onClick={() => by(1)} className={cn(arrow, "right-0")}>
              <Chevron dir="right" />
            </button>
          )}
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
ScrollableTabs.displayName = "ScrollableTabs";

export { ScrollableTabs };
