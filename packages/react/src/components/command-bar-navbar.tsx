"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { NavLink } from "../lib/nav-link";
import { useControllable } from "../lib/use-controllable";
import type { NavItem } from "./nav-types";

export interface CommandBarNavbarProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange" | "defaultValue"> {
  brand: React.ReactNode;
  items: readonly NavItem[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  /** Called when the search trigger is pressed or Cmd/Ctrl+K is used. */
  onCommand?: () => void;
  commandLabel?: string;
}

/** Navbar with a wide search-style trigger. Cmd or Ctrl plus K fires onCommand from anywhere on the page. */
const CommandBarNavbar = React.forwardRef<HTMLElement, CommandBarNavbarProps>(({ brand, items, value, defaultValue, onValueChange, onCommand, commandLabel = "Search", className, ...props }, ref) => {
  const [cur, setCur] = useControllable(value, defaultValue ?? items[0]?.id ?? "", onValueChange);
  React.useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onCommand?.();
      }
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [onCommand]);
  return (
    <nav ref={ref} aria-label="Primary" className={cn("flex h-14 items-center gap-4 border-b border-border px-4", className)} {...props}>
      <span className="font-semibold text-foreground">{brand}</span>
      <ul className="hidden items-center gap-1 md:flex">
        {items.map((it) => (
          <li key={it.id}>
            <NavLink item={it} active={it.id === cur} onSelect={setCur} className={cn("flex h-11 items-center rounded-md px-3 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", it.id === cur ? "font-medium text-foreground" : "text-muted-foreground hover:text-foreground")} />
          </li>
        ))}
      </ul>
      <button type="button" onClick={onCommand} className="ml-auto flex h-10 min-w-0 flex-1 items-center gap-2 rounded-md border border-input bg-muted/50 px-3 text-sm text-muted-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:max-w-64 md:flex-none md:basis-64">
        <span className="flex-1 truncate text-left">{commandLabel}</span>
        <kbd className="hidden rounded-sm border border-border bg-background px-1.5 font-mono text-[11px] sm:inline">Ctrl K</kbd>
      </button>
    </nav>
  );
});
CommandBarNavbar.displayName = "CommandBarNavbar";

export { CommandBarNavbar };
