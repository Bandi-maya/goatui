"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { NavLink } from "../lib/nav-link";
import { useControllable } from "../lib/use-controllable";
import type { NavItem } from "./nav-types";

export interface MonoLineNavbarProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange" | "defaultValue"> {
  brand: React.ReactNode;
  items: readonly NavItem[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  actions?: React.ReactNode;
}

/** Monospace navbar. Links carry index numbers and are divided by hairlines. */
const MonoLineNavbar = React.forwardRef<HTMLElement, MonoLineNavbarProps>(({ brand, items, value, defaultValue, onValueChange, actions, className, ...props }, ref) => {
  const [cur, setCur] = useControllable(value, defaultValue ?? items[0]?.id ?? "", onValueChange);
  return (
    <nav ref={ref} aria-label="Primary" className={cn("flex items-stretch border-y border-border bg-background font-mono text-xs uppercase tracking-wider", className)} {...props}>
      <span className="flex items-center border-r border-border px-4 font-semibold text-foreground">{brand}</span>
      <ul className="flex flex-1 overflow-x-auto">
        {items.map((it, i) => (
          <li key={it.id} className="shrink-0 border-r border-border">
            <NavLink item={it} active={it.id === cur} onSelect={setCur} className={cn("flex h-12 items-center gap-2 px-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring", it.id === cur ? "bg-foreground text-background" : "text-muted-foreground hover:bg-muted hover:text-foreground")}>
              <span className="opacity-60 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
              {it.label}
            </NavLink>
          </li>
        ))}
      </ul>
      {actions && <div className="flex items-center px-3">{actions}</div>}
    </nav>
  );
});
MonoLineNavbar.displayName = "MonoLineNavbar";

export { MonoLineNavbar };
