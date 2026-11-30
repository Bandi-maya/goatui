"use client";

import * as React from "react";
import { cn } from "./utils";

export interface TabItem {
  value: string;
  label: React.ReactNode;
  /** Panel content. Rendered only while the tab is active. */
  content?: React.ReactNode;
  disabled?: boolean;
  icon?: React.ReactNode;
  /** Small count or status shown after the label. */
  badge?: React.ReactNode;
}

export interface TabCoreProps {
  items: readonly TabItem[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Accessible name for the tab list. */
  label?: string;
}

export function useTabState({ items, value, defaultValue, onValueChange }: TabCoreProps) {
  const first = items.find((i) => !i.disabled)?.value ?? "";
  const [inner, setInner] = React.useState(defaultValue ?? first);
  const current = value ?? inner;
  const select = React.useCallback(
    (v: string) => {
      if (value === undefined) setInner(v);
      onValueChange?.(v);
    },
    [value, onValueChange]
  );
  return { current, select };
}

export const tabFocusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/** Arrow, Home and End keys move focus and selection across enabled tabs. */
export function tabKeyDown(
  e: React.KeyboardEvent<HTMLElement>,
  items: readonly TabItem[],
  current: string,
  select: (v: string) => void,
  orientation: "horizontal" | "vertical",
  listRef: React.RefObject<HTMLElement | null>
) {
  const enabled = items.filter((i) => !i.disabled);
  const idx = enabled.findIndex((i) => i.value === current);
  const next = orientation === "horizontal" ? "ArrowRight" : "ArrowDown";
  const prev = orientation === "horizontal" ? "ArrowLeft" : "ArrowUp";
  let target: TabItem | undefined;
  if (e.key === next) target = enabled[(idx + 1) % enabled.length];
  else if (e.key === prev) target = enabled[(idx - 1 + enabled.length) % enabled.length];
  else if (e.key === "Home") target = enabled[0];
  else if (e.key === "End") target = enabled[enabled.length - 1];
  if (!target) return;
  e.preventDefault();
  select(target.value);
  const el = listRef.current?.querySelector<HTMLElement>(`[data-tab-value="${CSS.escape(target.value)}"]`);
  el?.focus();
}

export function TabBadge({ children, active }: { children: React.ReactNode; active: boolean }) {
  return (
    <span
      className={cn(
        "ml-2 inline-flex min-w-5 items-center justify-center rounded-full px-1.5 text-[11px] font-semibold leading-5 tabular-nums",
        active ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
      )}
    >
      {children}
    </span>
  );
}

export function TabPanel({ id, tabId, children, className }: { id: string; tabId: string; children: React.ReactNode; className?: string }) {
  return (
    <div id={id} role="tabpanel" aria-labelledby={tabId} tabIndex={0} className={cn("mt-4 rounded-lg", tabFocusRing, className)}>
      {children}
    </div>
  );
}
