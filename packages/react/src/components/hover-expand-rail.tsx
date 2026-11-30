"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { NavItem } from "./nav-types";

export interface HoverExpandRailProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange" | "defaultValue"> {
  items: readonly NavItem[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
}

/** Slim icon rail that widens on hover or keyboard focus and shows labels. */
const HoverExpandRail = React.forwardRef<HTMLElement, HoverExpandRailProps>(
  ({ items, value, defaultValue, onValueChange, className, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultValue ?? items[0]?.id);
    const active = value ?? inner;
    const pick = (id: string) => {
      if (value === undefined) setInner(id);
      onValueChange?.(id);
    };

    return (
      <nav
        ref={ref}
        aria-label="Rail"
        className={cn(
          "group/rail w-14 max-w-full overflow-hidden rounded-md border border-border bg-sidebar p-2 text-sidebar-foreground transition-[width] duration-200 ease-out hover:w-48 focus-within:w-48",
          className
        )}
        {...props}
      >
        <ul className="flex flex-col gap-1">
          {items.map((it) => {
            const on = it.id === active;
            return (
              <li key={it.id}>
                <button
                  type="button"
                  disabled={it.disabled}
                  title={it.label}
                  aria-label={it.label}
                  aria-current={on ? "page" : undefined}
                  onClick={() => pick(it.id)}
                  className={cn(
                    "flex h-10 w-full items-center gap-3 rounded-md px-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-40",
                    on ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center">{it.icon}</span>
                  <span className="min-w-0 flex-1 truncate text-left opacity-0 transition-opacity duration-150 group-hover/rail:opacity-100 group-focus-within/rail:opacity-100">{it.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    );
  }
);
HoverExpandRail.displayName = "HoverExpandRail";

export { HoverExpandRail };
