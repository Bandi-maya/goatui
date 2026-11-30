"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { NavLink } from "../lib/nav-link";
import { useControllable } from "../lib/use-controllable";
import type { NavItem } from "./nav-types";

export interface CenterOrbNavbarProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange" | "defaultValue"> {
  /** Content of the round brand orb in the middle. */
  orb: React.ReactNode;
  items: readonly NavItem[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  /** Called when the orb is pressed. */
  onOrbPress?: () => void;
  orbLabel?: string;
}

/** Links split either side of a round brand orb that sits proud of the bar. */
const CenterOrbNavbar = React.forwardRef<HTMLElement, CenterOrbNavbarProps>(({ orb, items, value, defaultValue, onValueChange, onOrbPress, orbLabel = "Home", className, ...props }, ref) => {
  const [cur, setCur] = useControllable(value, defaultValue ?? items[0]?.id ?? "", onValueChange);
  const half = Math.ceil(items.length / 2);
  const group = (list: readonly NavItem[], end: "start" | "end") => (
    <ul className={cn("flex min-w-0 flex-1 items-center gap-0.5 overflow-x-auto sm:gap-1", end === "end" ? "justify-start pl-9" : "justify-end pr-9")}>
      {list.map((it) => (
        <li key={it.id}>
          <NavLink item={it} active={it.id === cur} onSelect={setCur} className={cn("flex h-11 items-center rounded-md shrink-0 px-2 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:px-3", it.id === cur ? "font-medium text-foreground" : "text-muted-foreground hover:text-foreground")} />
        </li>
      ))}
    </ul>
  );
  return (
    <nav ref={ref} aria-label="Primary" className={cn("relative flex h-14 items-center rounded-md border border-border bg-card px-2", className)} {...props}>
      {group(items.slice(0, half), "start")}
      <button type="button" aria-label={orbLabel} onClick={onOrbPress} className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-4 border-background bg-primary text-sm font-semibold text-primary-foreground shadow-md transition-transform duration-150 ease-out hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
        {orb}
      </button>
      {group(items.slice(half), "end")}
    </nav>
  );
});
CenterOrbNavbar.displayName = "CenterOrbNavbar";

export { CenterOrbNavbar };
