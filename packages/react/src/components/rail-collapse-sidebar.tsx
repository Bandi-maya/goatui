"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ChevronsLeftIcon, ChevronsRightIcon } from "../lib/nav-icons";
import type { NavItem } from "./nav-types";

export interface RailCollapseSidebarProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange" | "defaultValue"> {
  items: readonly NavItem[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  collapsed?: boolean;
  defaultCollapsed?: boolean;
  onCollapsedChange?: (collapsed: boolean) => void;
  /** Text next to the brand mark (named heading, not title, to keep the native attribute) when expanded. */
  heading?: React.ReactNode;
  /** Brand mark, always visible. */
  mark?: React.ReactNode;
}

/** Icon rail that expands into a labelled sidebar. Collapsed items keep their name for screen readers and a native tooltip. */
const RailCollapseSidebar = React.forwardRef<HTMLElement, RailCollapseSidebarProps>(
  ({ items, value, defaultValue, onValueChange, collapsed, defaultCollapsed = false, onCollapsedChange, heading, mark, className, ...props }, ref) => {
    const [innerValue, setInnerValue] = React.useState(defaultValue ?? items[0]?.id);
    const [innerCollapsed, setInnerCollapsed] = React.useState(defaultCollapsed);
    const active = value ?? innerValue;
    const isCollapsed = collapsed ?? innerCollapsed;

    const toggle = () => {
      if (collapsed === undefined) setInnerCollapsed(!isCollapsed);
      onCollapsedChange?.(!isCollapsed);
    };
    const pick = (id: string) => {
      if (value === undefined) setInnerValue(id);
      onValueChange?.(id);
    };

    return (
      <nav
        ref={ref}
        aria-label="Sidebar"
        data-collapsed={isCollapsed}
        className={cn("flex h-full flex-col gap-2 rounded-md border border-border bg-sidebar p-2 text-sidebar-foreground transition-[width] duration-200 ease-out", isCollapsed ? "w-14" : "w-52", className)}
        {...props}
      >
        <div className="flex h-10 items-center gap-2 overflow-hidden px-1">
          {mark && <span className="flex h-8 w-8 shrink-0 items-center justify-center">{mark}</span>}
          {!isCollapsed && heading && <span className="truncate text-sm font-semibold">{heading}</span>}
        </div>
        <ul className="flex flex-1 flex-col gap-1">
          {items.map((it) => {
            const on = it.id === active;
            const cls = cn(
              "flex h-10 w-full items-center gap-3 rounded-md px-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-40",
              on ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground"
            );
            const inner = (
              <>
                <span className="flex h-5 w-5 shrink-0 items-center justify-center">{it.icon}</span>
                {!isCollapsed && <span className="min-w-0 flex-1 truncate text-left">{it.label}</span>}
                {!isCollapsed && it.badge != null && <span className="shrink-0 rounded-full bg-background/20 px-1.5 text-[11px] tabular-nums">{it.badge}</span>}
              </>
            );
            return (
              <li key={it.id}>
                {it.href ? (
                  <a href={it.href} title={it.label} aria-label={isCollapsed ? it.label : undefined} aria-current={on ? "page" : undefined} onClick={() => pick(it.id)} className={cls}>
                    {inner}
                  </a>
                ) : (
                  <button type="button" disabled={it.disabled} title={it.label} aria-label={isCollapsed ? it.label : undefined} aria-current={on ? "page" : undefined} onClick={() => pick(it.id)} className={cls}>
                    {inner}
                  </button>
                )}
              </li>
            );
          })}
        </ul>
        <button
          type="button"
          aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          aria-expanded={!isCollapsed}
          onClick={toggle}
          className="flex h-10 w-full items-center gap-3 rounded-md px-2.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span className="flex h-5 w-5 shrink-0 items-center justify-center">{isCollapsed ? <ChevronsRightIcon className="h-4 w-4" /> : <ChevronsLeftIcon className="h-4 w-4" />}</span>
          {!isCollapsed && <span>Collapse</span>}
        </button>
      </nav>
    );
  }
);
RailCollapseSidebar.displayName = "RailCollapseSidebar";

export { RailCollapseSidebar };
