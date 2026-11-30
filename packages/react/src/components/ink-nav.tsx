"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/use-controllable";
import type { NavItem } from "./nav-types";

export interface InkNavProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange" | "defaultValue"> {
  items: readonly NavItem[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
}

/** Top nav on a hairline with an ink underline that slides between items. */
const InkNav = React.forwardRef<HTMLElement, InkNavProps>(({ items, value, defaultValue, onValueChange, className, ...props }, ref) => {
  const reduce = useReducedMotion();
  const uid = React.useId();
  const [cur, setCur] = useControllable(value, defaultValue ?? items[0]?.id ?? "", onValueChange);
  return (
    <nav ref={ref} aria-label="Primary" className={cn("max-w-full border-b border-border", className)} {...props}>
      <ul className="m-0 list-none p-0 flex gap-1 overflow-x-auto">
        {items.map((it) => {
          const active = it.id === cur;
          const cls = cn("relative flex h-11 items-center gap-1.5 whitespace-nowrap rounded-sm px-3 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", active ? "font-medium text-foreground" : "text-muted-foreground [@media(hover:hover)]:hover:text-foreground", it.disabled && "pointer-events-none opacity-50");
          const inner = (
            <>
              {it.icon}
              {it.label}
              {it.badge != null && <span className="rounded-full bg-muted px-1.5 text-xs tabular-nums text-muted-foreground">{it.badge}</span>}
              {active && <motion.span layoutId={`ink-${uid}`} aria-hidden className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-foreground" transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 500, damping: 36 }} />}
            </>
          );
          return (
            <li key={it.id}>
              {it.href ? <a href={it.href} aria-current={active ? "page" : undefined} onClick={() => setCur(it.id)} className={cls}>{inner}</a> : <button type="button" disabled={it.disabled} aria-current={active ? "page" : undefined} onClick={() => setCur(it.id)} className={cls}>{inner}</button>}
            </li>
          );
        })}
      </ul>
    </nav>
  );
});
InkNav.displayName = "InkNav";

export { InkNav };
