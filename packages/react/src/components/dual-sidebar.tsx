"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/use-controllable";
import type { NavItem } from "./nav-types";

export interface DualSidebarGroup {
  id: string;
  label: string;
  icon: React.ReactNode;
  items: readonly NavItem[];
}

export interface DualSidebarProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange" | "defaultValue"> {
  groups: readonly DualSidebarGroup[];
  /** Controlled group id shown in the panel. */
  group?: string;
  defaultGroup?: string;
  onGroupChange?: (id: string) => void;
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
}

/** Icon column for groups plus a panel that swaps to the chosen group's pages. */
const DualSidebar = React.forwardRef<HTMLElement, DualSidebarProps>(({ groups, group, defaultGroup, onGroupChange, value, defaultValue, onValueChange, className, ...props }, ref) => {
  const reduce = useReducedMotion();
  const uid = React.useId();
  const [g, setG] = useControllable(group, defaultGroup ?? groups[0]?.id ?? "", onGroupChange);
  const [cur, setCur] = useControllable(value, defaultValue ?? groups[0]?.items[0]?.id ?? "", onValueChange);
  const active = groups.find((x) => x.id === g) ?? groups[0];
  return (
    <nav ref={ref} aria-label="Sidebar" className={cn("flex h-64 overflow-hidden rounded-md border border-border bg-card", className)} {...props}>
      <ul className="m-0 list-none p-0 flex w-14 shrink-0 flex-col items-center gap-1 border-r border-border bg-muted/50 py-2">
        {groups.map((x) => (
          <li key={x.id}>
            <button type="button" aria-label={x.label} aria-pressed={x.id === g} onClick={() => setG(x.id)} className={cn("relative flex h-11 w-11 items-center justify-center rounded-md transition-[color,background-color,transform] duration-100 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&>svg]:h-5 [&>svg]:w-5", x.id === g ? "text-foreground" : "text-muted-foreground [@media(hover:hover)]:hover:text-foreground")}>
              {x.id === g && <motion.span layoutId={`dual-${uid}`} aria-hidden className="absolute inset-0 rounded-md bg-card shadow-sm" transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 480, damping: 34 }} />}
              <span className="relative">{x.icon}</span>
            </button>
          </li>
        ))}
      </ul>
      <div className="relative w-48 overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={active?.id} initial={reduce ? false : { opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ duration: reduce ? 0 : 0.16, ease: [0.32, 0.72, 0, 1] }} className="p-2">
            <p className="px-2.5 pb-1 pt-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">{active?.label}</p>
            <ul className="m-0 list-none p-0 flex flex-col gap-0.5">
              {active?.items.map((it) => (
                <li key={it.id}>
                  <button type="button" disabled={it.disabled} aria-current={it.id === cur ? "page" : undefined} onClick={() => setCur(it.id)} className={cn("flex h-11 w-full items-center rounded-md px-2.5 text-left text-sm transition-[color,background-color,transform] duration-100 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", it.id === cur ? "bg-muted font-medium text-foreground" : "text-muted-foreground [@media(hover:hover)]:hover:bg-muted [@media(hover:hover)]:hover:text-foreground")}>
                    <span className="flex-1 truncate">{it.label}</span>
                    {it.badge != null && <span className="text-xs tabular-nums">{it.badge}</span>}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </nav>
  );
});
DualSidebar.displayName = "DualSidebar";

export { DualSidebar };
