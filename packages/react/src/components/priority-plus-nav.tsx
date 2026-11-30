"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useOutsidePress } from "../lib/use-dismiss";
import { ChevronDownIcon } from "../lib/icons";
import type { NavItem } from "./nav-types";

export interface PriorityPlusNavProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange" | "defaultValue"> {
  items: readonly NavItem[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  /** Force the number of visible items instead of measuring the container. */
  maxVisible?: number;
  moreLabel?: string;
}

/** Navigation that measures its width. Items that do not fit fold into a "More +N" menu. */
const PriorityPlusNav = React.forwardRef<HTMLElement, PriorityPlusNavProps>(
  ({ items, value, defaultValue, onValueChange, maxVisible, moreLabel = "More", className, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultValue ?? items[0]?.id);
    const active = value ?? inner;
    const wrap = React.useRef<HTMLDivElement>(null);
    const measure = React.useRef<HTMLDivElement>(null);
    const menuRef = React.useRef<HTMLDivElement>(null);
    const [fit, setFit] = React.useState(items.length);
    const [open, setOpen] = React.useState(false);

    React.useLayoutEffect(() => {
      if (maxVisible !== undefined) return;
      const calc = () => {
        const w = wrap.current?.clientWidth ?? 0;
        const kids = Array.from(measure.current?.children ?? []) as HTMLElement[];
        if (!w || !kids.length) return setFit(items.length);
        const widths = kids.map((k) => k.offsetWidth + 4);
        const total = widths.reduce((a, b) => a + b, 0);
        if (total <= w) return setFit(items.length);
        const room = w - 88;
        let used = 0;
        let n = 0;
        for (const x of widths) {
          if (used + x > room) break;
          used += x;
          n++;
        }
        setFit(Math.max(n, 1));
      };
      calc();
      if (typeof ResizeObserver === "undefined") return;
      const ro = new ResizeObserver(calc);
      if (wrap.current) ro.observe(wrap.current);
      return () => ro.disconnect();
    }, [items, maxVisible]);

    const visible = Math.min(maxVisible ?? fit, items.length);
    const shown = items.slice(0, visible);
    const hidden = items.slice(visible);
    const hiddenActive = hidden.some((i) => i.id === active);
    useOutsidePress(menuRef, open, () => setOpen(false));

    const pick = (id: string) => {
      if (value === undefined) setInner(id);
      onValueChange?.(id);
      setOpen(false);
    };
    const tab = "relative inline-flex h-10 shrink-0 items-center rounded-md px-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

    return (
      <nav ref={ref} aria-label="Primary" className={cn("w-full", className)} {...props}>
        <div ref={wrap} className="relative flex w-full items-center gap-1 border-b border-border">
          {shown.map((it) => {
            const on = it.id === active;
            return (
              <button key={it.id} type="button" aria-current={on ? "page" : undefined} onClick={() => pick(it.id)} className={cn(tab, on ? "text-foreground" : "text-muted-foreground hover:text-foreground")}>
                {it.label}
                {on && <span aria-hidden className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-primary" />}
              </button>
            );
          })}
          {hidden.length > 0 && (
            <div ref={menuRef} className="relative ml-auto">
              <button type="button" aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen((o) => !o)} className={cn(tab, hiddenActive ? "text-foreground" : "text-muted-foreground hover:text-foreground")}>
                {moreLabel}
                <span className="ml-1.5 rounded-full bg-muted px-1.5 text-[11px] tabular-nums">+{hidden.length}</span>
                <ChevronDownIcon className={cn("ml-1 h-3.5 w-3.5 transition-transform", open && "rotate-180")} />
                {hiddenActive && <span aria-hidden className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-primary" />}
              </button>
              {open && (
                <div role="menu" onKeyDown={(e) => e.key === "Escape" && setOpen(false)} className="absolute right-0 top-full z-20 mt-1 min-w-40 rounded-md border border-border bg-popover p-1 text-popover-foreground shadow-md">
                  {hidden.map((it) => (
                    <button key={it.id} role="menuitem" type="button" onClick={() => pick(it.id)} className={cn("flex h-9 w-full items-center rounded-sm px-2.5 text-left text-sm transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", it.id === active && "font-semibold text-primary")}>
                      {it.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
        {/* Off-screen copy used only for measuring natural widths. */}
        <div ref={measure} aria-hidden className="pointer-events-none invisible absolute -left-[9999px] top-0 flex h-0 overflow-hidden whitespace-nowrap">
          {items.map((it) => (
            <span key={it.id} className="inline-flex px-3 text-sm font-medium">
              {it.label}
            </span>
          ))}
        </div>
      </nav>
    );
  }
);
PriorityPlusNav.displayName = "PriorityPlusNav";

export { PriorityPlusNav };
