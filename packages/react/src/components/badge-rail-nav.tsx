"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/use-controllable";
import type { NavItem } from "./nav-types";

export interface BadgeRailNavProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange" | "defaultValue"> {
  items: readonly NavItem[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
}

/** Vertical nav with count badges and a notch that slides along the left edge. */
const BadgeRailNav = React.forwardRef<HTMLElement, BadgeRailNavProps>(({ items, value, defaultValue, onValueChange, className, ...props }, ref) => {
  const reduce = useReducedMotion();
  const uid = React.useId();
  const [cur, setCur] = useControllable(value, defaultValue ?? items[0]?.id ?? "", onValueChange);
  return (
    <nav ref={ref} aria-label="Sections" className={cn("w-56", className)} {...props}>
      <ul className="m-0 list-none p-0 flex flex-col gap-0.5 border-l border-border">
        {items.map((it) => {
          const active = it.id === cur;
          const cls = cn("relative flex h-11 w-full items-center gap-2.5 rounded-r-md pl-3 pr-2 text-left text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", active ? "bg-muted font-medium text-foreground" : "text-muted-foreground [@media(hover:hover)]:hover:bg-muted [@media(hover:hover)]:hover:text-foreground", it.disabled && "pointer-events-none opacity-50");
          const inner = (
            <>
              {active && <motion.span layoutId={`notch-${uid}`} aria-hidden className="absolute -left-px top-1.5 bottom-1.5 w-0.5 rounded-full bg-primary" transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 500, damping: 36 }} />}
              {it.icon && <span className="shrink-0 [&>svg]:h-4 [&>svg]:w-4">{it.icon}</span>}
              <span className="min-w-0 flex-1 truncate">{it.label}</span>
              {it.badge != null && <span className={cn("rounded-full px-1.5 text-xs tabular-nums", active ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground")}>{it.badge}</span>}
            </>
          );
          return <li key={it.id}>{it.href ? <a href={it.href} aria-current={active ? "page" : undefined} onClick={() => setCur(it.id)} className={cls}>{inner}</a> : <button type="button" disabled={it.disabled} aria-current={active ? "page" : undefined} onClick={() => setCur(it.id)} className={cls}>{inner}</button>}</li>;
        })}
      </ul>
    </nav>
  );
});
BadgeRailNav.displayName = "BadgeRailNav";

export { BadgeRailNav };
