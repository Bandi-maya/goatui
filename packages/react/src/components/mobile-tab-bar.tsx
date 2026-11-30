"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { NavLink } from "../lib/nav-link";
import { useControllable } from "../lib/use-controllable";
import type { NavItem } from "./nav-types";

export interface MobileTabBarProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange" | "defaultValue"> {
  /** Three to five items. Each should have an icon. */
  items: readonly NavItem[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
}

/** Bottom tab bar. A top indicator slides to the active tab and badges ride the icons. */
const MobileTabBar = React.forwardRef<HTMLElement, MobileTabBarProps>(({ items, value, defaultValue, onValueChange, className, ...props }, ref) => {
  const reduce = useReducedMotion();
  const uid = React.useId();
  const [cur, setCur] = useControllable(value, defaultValue ?? items[0]?.id ?? "", onValueChange);
  return (
    <nav ref={ref} aria-label="Tabs" className={cn("border-t border-border bg-card pb-[env(safe-area-inset-bottom)]", className)} {...props}>
      <ul className="flex">
        {items.map((it) => {
          const active = it.id === cur;
          return (
            <li key={it.id} className="flex-1">
              <NavLink item={it} active={active} onSelect={setCur} className={cn("relative flex h-14 w-full flex-col items-center justify-center gap-0.5 text-[11px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring", active ? "font-medium text-foreground" : "text-muted-foreground")}>
                {active && <motion.span layoutId={`mtb-${uid}`} aria-hidden className="absolute inset-x-4 top-0 h-0.5 rounded-b-full bg-primary" transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 500, damping: 36 }} />}
                <span className="relative [&>svg]:h-5 [&>svg]:w-5">
                  {it.icon}
                  {it.badge != null && <span className="absolute -right-2.5 -top-1.5 min-w-4 rounded-full bg-primary px-1 text-center text-[10px] leading-4 tabular-nums text-primary-foreground">{it.badge}</span>}
                </span>
                <span>{it.label}</span>
              </NavLink>
            </li>
          );
        })}
      </ul>
    </nav>
  );
});
MobileTabBar.displayName = "MobileTabBar";

export { MobileTabBar };
