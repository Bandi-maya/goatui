"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { NavLink } from "../lib/nav-link";
import { useControllable } from "../lib/use-controllable";
import type { NavItem } from "./nav-types";

export interface SegmentedTabsNavbarProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange" | "defaultValue"> {
  brand: React.ReactNode;
  items: readonly NavItem[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  actions?: React.ReactNode;
}

/** Brand on the left, actions on the right, and the page links as a centred segmented control. */
const SegmentedTabsNavbar = React.forwardRef<HTMLElement, SegmentedTabsNavbarProps>(({ brand, items, value, defaultValue, onValueChange, actions, className, ...props }, ref) => {
  const reduce = useReducedMotion();
  const uid = React.useId();
  const [cur, setCur] = useControllable(value, defaultValue ?? items[0]?.id ?? "", onValueChange);
  return (
    <nav ref={ref} aria-label="Primary" className={cn("flex items-center gap-3 border-b border-border px-4 py-2", className)} {...props}>
      <span className="min-w-0 flex-1 basis-0 truncate font-semibold text-foreground">{brand}</span>
      <ul className="flex min-w-0 shrink overflow-x-auto rounded-md bg-muted p-1">
        {items.map((it) => (
          <li key={it.id}>
            <NavLink item={it} active={it.id === cur} onSelect={setCur} className={cn("relative flex h-9 items-center rounded-sm px-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", it.id === cur ? "text-foreground" : "text-muted-foreground hover:text-foreground")}>
              {it.id === cur && <motion.span layoutId={`seg-${uid}`} aria-hidden className="absolute inset-0 rounded-sm bg-card shadow-sm" transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 480, damping: 34 }} />}
              <span className="relative">{it.label}</span>
            </NavLink>
          </li>
        ))}
      </ul>
      <div className="flex flex-1 basis-0 justify-end whitespace-nowrap">{actions}</div>
    </nav>
  );
});
SegmentedTabsNavbar.displayName = "SegmentedTabsNavbar";

export { SegmentedTabsNavbar };
