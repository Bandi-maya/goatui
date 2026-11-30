"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ScrollSyncTab {
  id: string;
  label: string;
  content: React.ReactNode;
}

export interface ScrollSyncTabsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  tabs: readonly ScrollSyncTab[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
}

/** Swipeable snap panels. The tab indicator follows the scroll position, not just the last click. */
const ScrollSyncTabs = React.forwardRef<HTMLDivElement, ScrollSyncTabsProps>(
  ({ tabs, value, defaultValue, onValueChange, className, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultValue ?? tabs[0]?.id);
    const active = value ?? inner;
    const idx = Math.max(0, tabs.findIndex((t) => t.id === active));
    const scroller = React.useRef<HTMLDivElement>(null);
    const [progress, setProgress] = React.useState(idx);
    const n = tabs.length;

    const commit = (id: string) => {
      if (value === undefined) setInner(id);
      onValueChange?.(id);
    };
    const onScroll = () => {
      const el = scroller.current;
      if (!el || !el.clientWidth) return;
      const p = Math.min(Math.max(el.scrollLeft / el.clientWidth, 0), n - 1);
      setProgress(p);
      const near = tabs[Math.round(p)];
      if (near && near.id !== active) commit(near.id);
    };
    const go = (i: number) => {
      commit(tabs[i].id);
      setProgress(i);
      const el = scroller.current;
      el?.scrollTo?.({ left: i * el.clientWidth, behavior: "smooth" });
    };
    const onKey = (e: React.KeyboardEvent) => {
      const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (!d) return;
      e.preventDefault();
      go((idx + d + n) % n);
    };

    return (
      <div ref={ref} className={cn("w-full", className)} {...props}>
        <div role="tablist" aria-label="Sections" onKeyDown={onKey} className="relative grid border-b border-border" style={{ gridTemplateColumns: `repeat(${n}, 1fr)` }}>
          {tabs.map((t, i) => (
            <button key={t.id} id={`${t.id}-tab`} role="tab" type="button" aria-selected={i === idx} aria-controls={`${t.id}-panel`} tabIndex={i === idx ? 0 : -1} onClick={() => go(i)} className={cn("h-10 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", i === idx ? "text-foreground" : "text-muted-foreground hover:text-foreground")}>
              {t.label}
            </button>
          ))}
          <span aria-hidden className="pointer-events-none absolute -bottom-px left-0 h-0.5" style={{ width: `${100 / n}%`, transform: `translateX(${progress * 100}%)` }}>
            <span className="mx-3 block h-full rounded-full bg-primary" />
          </span>
        </div>
        <div ref={scroller} onScroll={onScroll} className="flex w-full snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {tabs.map((t) => (
            <div key={t.id} id={`${t.id}-panel`} role="tabpanel" aria-labelledby={`${t.id}-tab`} className="w-full shrink-0 snap-center p-4">
              {t.content}
            </div>
          ))}
        </div>
      </div>
    );
  }
);
ScrollSyncTabs.displayName = "ScrollSyncTabs";

export { ScrollSyncTabs };
