"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { NavLink } from "../lib/nav-link";
import { useScrolled } from "../lib/use-scrolled";
import { useControllable } from "../lib/use-controllable";
import type { NavItem } from "./nav-types";

export interface ShrinkLedgerNavbarProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange" | "defaultValue"> {
  brand: React.ReactNode;
  items: readonly NavItem[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  actions?: React.ReactNode;
  /** Scroll container to watch. Defaults to the window. */
  scrollRef?: React.RefObject<HTMLElement | null>;
  /** Scroll distance in px at which the bar compacts. */
  threshold?: number;
  /** Controlled compact state. Overrides scroll detection. */
  compact?: boolean;
}

/** Two-row ledger header (brand above, links below) that folds into one slim row once the page scrolls. */
const ShrinkLedgerNavbar = React.forwardRef<HTMLElement, ShrinkLedgerNavbarProps>(({ brand, items, value, defaultValue, onValueChange, actions, scrollRef, threshold = 24, compact, className, ...props }, ref) => {
  const scrolled = useScrolled(threshold, scrollRef);
  const small = compact ?? scrolled;
  const [cur, setCur] = useControllable(value, defaultValue ?? items[0]?.id ?? "", onValueChange);
  return (
    <header ref={ref as React.Ref<HTMLElement>} data-compact={small} className={cn("sticky top-0 z-20 border-b border-border bg-background/95 backdrop-blur transition-[padding] duration-200 ease-out", small ? "py-1" : "py-3", className)} {...props}>
      <div className={cn("flex items-center gap-4 px-4", small ? "flex-row" : "flex-col sm:flex-row sm:justify-between")}>
        <div className={cn("font-semibold text-foreground transition-[font-size] duration-200", small ? "text-sm" : "text-xl")}>{brand}</div>
        <nav aria-label="Primary" className={cn(small ? "flex-1" : "w-full sm:w-auto")}>
          <ul className={cn("flex items-center gap-1 overflow-x-auto", small ? "justify-end" : "justify-center")}>
            {items.map((it) => (
              <li key={it.id} className="shrink-0">
                <NavLink item={it} active={it.id === cur} onSelect={setCur} className={cn("flex h-11 items-center border-b-2 px-3 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", it.id === cur ? "border-foreground font-medium text-foreground" : "border-transparent text-muted-foreground hover:text-foreground")} />
              </li>
            ))}
          </ul>
        </nav>
        {actions && <div className="hidden sm:block">{actions}</div>}
      </div>
    </header>
  );
});
ShrinkLedgerNavbar.displayName = "ShrinkLedgerNavbar";

export { ShrinkLedgerNavbar };
