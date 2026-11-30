"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { getTabbable } from "../lib/focus";

export interface FocusTrapRegionProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Trap only while true. Default true. */
  active?: boolean;
  /** Where focus goes when the trap turns on: first tabbable item, or the region itself. Default "first". */
  initialFocus?: "first" | "container";
  /** Put focus back on the element that had it before. Default true. */
  returnFocus?: boolean;
  /** Called when Escape is pressed inside. */
  onEscape?: () => void;
}

/** Keeps Tab and Shift+Tab inside a region while active, moves focus in when it turns on, and returns focus when it turns off. If focus leaves by other means (a click outside), the next Tab brings it back. This is the building block for dialogs and menus; it does not add a backdrop or aria-modal for you. */
export function FocusTrapRegion({ active = true, initialFocus = "first", returnFocus = true, onEscape, className, children, onKeyDown, ...props }: FocusTrapRegionProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    if (!active) return;
    const prev = document.activeElement as HTMLElement | null;
    const el = ref.current;
    if (el) {
      const first = initialFocus === "first" ? getTabbable(el)[0] : undefined;
      (first ?? el).focus();
    }
    return () => { if (returnFocus) prev?.focus?.(); };
  }, [active, initialFocus, returnFocus]);

  const key = (e: React.KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(e);
    if (e.defaultPrevented || !active) return;
    if (e.key === "Escape" && onEscape) { e.stopPropagation(); onEscape(); return; }
    if (e.key !== "Tab" || !ref.current) return;
    const items = getTabbable(ref.current);
    if (!items.length) { e.preventDefault(); ref.current.focus(); return; }
    const first = items[0], last = items[items.length - 1];
    const cur = document.activeElement;
    if (e.shiftKey && (cur === first || cur === ref.current || !ref.current.contains(cur))) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && (cur === last || !ref.current.contains(cur))) { e.preventDefault(); first.focus(); }
  };
  return <div ref={ref} tabIndex={-1} onKeyDown={key} className={cn("focus:outline-none", className)} {...props}>{children}</div>;
}
