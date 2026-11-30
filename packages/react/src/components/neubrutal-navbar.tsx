"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { NavLink } from "../lib/nav-link";
import { useControllable } from "../lib/use-controllable";
import type { NavItem } from "./nav-types";

export interface NeubrutalNavbarProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange" | "defaultValue"> {
  brand: React.ReactNode;
  items: readonly NavItem[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  actions?: React.ReactNode;
}

/** Hard-edged navbar: thick border, offset block shadow, and links that press into the page when active or pressed. */
const NeubrutalNavbar = React.forwardRef<HTMLElement, NeubrutalNavbarProps>(({ brand, items, value, defaultValue, onValueChange, actions, className, ...props }, ref) => {
  const [cur, setCur] = useControllable(value, defaultValue ?? items[0]?.id ?? "", onValueChange);
  return (
    <nav ref={ref} aria-label="Primary" className={cn("flex flex-wrap items-center gap-2 rounded-md border-2 border-foreground bg-card p-2 shadow-[4px_4px_0_0] shadow-foreground", className)} {...props}>
      <span className="rounded-sm border-2 border-foreground bg-primary px-2.5 py-1 text-sm font-bold text-primary-foreground">{brand}</span>
      <ul className="flex flex-1 flex-wrap items-center gap-1.5">
        {items.map((it) => (
          <li key={it.id}>
            <NavLink item={it} active={it.id === cur} onSelect={setCur} className={cn("flex h-10 items-center rounded-sm border-2 px-3 text-sm font-semibold transition-[transform,box-shadow] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ring-offset-background active:translate-x-0.5 active:translate-y-0.5", it.id === cur ? "translate-x-0.5 translate-y-0.5 border-foreground bg-foreground text-background" : "border-foreground bg-card text-foreground shadow-[2px_2px_0_0] shadow-foreground hover:bg-muted")} />
          </li>
        ))}
      </ul>
      {actions}
    </nav>
  );
});
NeubrutalNavbar.displayName = "NeubrutalNavbar";

export { NeubrutalNavbar };
