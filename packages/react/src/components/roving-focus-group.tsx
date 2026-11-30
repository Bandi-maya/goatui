"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RovingFocusGroupProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onFocus"> {
  /** Which arrow keys move: "horizontal" (left, right), "vertical" (up, down) or "both". Default "horizontal". */
  orientation?: "horizontal" | "vertical" | "both";
  /** Wrap from the last item to the first. Default true. */
  loop?: boolean;
  /** Called with the item element that took focus. */
  onItemFocus?: (el: HTMLElement) => void;
}

const SEL = "[data-roving-item]:not([disabled]):not([aria-disabled='true'])";

/** One Tab stop for a set of items, moved with arrow keys, Home and End (toolbar, tab list, menu bar pattern). Items need data-roving-item (use RovingItem). The group keeps tabindex 0 on the last focused item and -1 on the rest, so Tab leaves the group and returns to where you were. Give the group a role and a label. */
export function RovingFocusGroup({ orientation = "horizontal", loop = true, onItemFocus, className, children, onKeyDown, ...props }: RovingFocusGroupProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const active = React.useRef<HTMLElement | null>(null);
  const sync = React.useCallback(() => {
    const root = ref.current; if (!root) return;
    const items = Array.from(root.querySelectorAll<HTMLElement>(SEL));
    if (!items.length) return;
    if (!active.current || !items.includes(active.current)) active.current = items[0];
    items.forEach((it) => it.tabIndex = it === active.current ? 0 : -1);
  }, []);
  React.useEffect(sync);

  const key = (e: React.KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(e);
    if (e.defaultPrevented) return;
    const root = ref.current; if (!root) return;
    const items = Array.from(root.querySelectorAll<HTMLElement>(SEL));
    const i = items.findIndex((it) => it === e.target || it.contains(e.target as Node));
    if (i < 0) return;
    const h = orientation !== "vertical", v = orientation !== "horizontal";
    let n = i;
    if ((e.key === "ArrowRight" && h) || (e.key === "ArrowDown" && v)) n = i + 1;
    else if ((e.key === "ArrowLeft" && h) || (e.key === "ArrowUp" && v)) n = i - 1;
    else if (e.key === "Home") n = 0;
    else if (e.key === "End") n = items.length - 1;
    else return;
    e.preventDefault();
    if (n >= items.length) n = loop ? 0 : items.length - 1;
    if (n < 0) n = loop ? items.length - 1 : 0;
    items[n].focus();
  };
  const focusIn = (e: React.FocusEvent<HTMLDivElement>) => {
    const it = (e.target as HTMLElement).closest<HTMLElement>("[data-roving-item]");
    if (!it || !ref.current?.contains(it)) return;
    active.current = it; sync(); onItemFocus?.(it);
  };
  return <div ref={ref} onKeyDown={key} onFocus={focusIn} className={className} {...props}>{children}</div>;
}

export interface RovingItemProps extends React.HTMLAttributes<HTMLElement> {
  as?: "button" | "div" | "a" | "li" | "span";
  disabled?: boolean;
  href?: string;
}

/** An item of a RovingFocusGroup. A button by default. */
export const RovingItem = React.forwardRef<HTMLElement, RovingItemProps>(({ as = "button", disabled, className, ...props }, ref) => {
  const common = { "data-roving-item": "", ref: ref as React.Ref<never>, className: cn("focus-visible:outline-2 focus-visible:outline-ring", className), ...props } as Record<string, unknown>;
  if (as === "button") return React.createElement("button", { type: "button", disabled, ...common });
  if (disabled) common["aria-disabled"] = "true";
  return React.createElement(as, common);
});
RovingItem.displayName = "RovingItem";
