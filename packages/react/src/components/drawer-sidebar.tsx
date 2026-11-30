"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { XIcon } from "../lib/icons";
import { useControllable } from "../lib/use-controllable";
import type { NavItem } from "./nav-types";

export interface DrawerSidebarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  items: readonly NavItem[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  side?: "left" | "right";
  heading?: React.ReactNode;
}

/** Drawer that slides over its positioned parent with a dimmed backdrop. Esc or a backdrop press closes it. */
const DrawerSidebar = React.forwardRef<HTMLDivElement, DrawerSidebarProps>(({ items, open, onOpenChange, value, defaultValue, onValueChange, side = "left", heading, className, ...props }, ref) => {
  const reduce = useReducedMotion();
  const [cur, setCur] = useControllable(value, defaultValue ?? items[0]?.id ?? "", onValueChange);
  const first = React.useRef<HTMLButtonElement>(null);
  React.useEffect(() => {
    if (open) first.current?.focus();
  }, [open]);
  const off = side === "left" ? "-100%" : "100%";
  return (
    <AnimatePresence>
      {open && (
        <div ref={ref} className={cn("absolute inset-0 z-30 overflow-hidden", className)} onKeyDown={(e) => e.key === "Escape" && onOpenChange(false)} {...props}>
          <motion.div aria-hidden className="absolute inset-0 bg-foreground/40" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduce ? 0 : 0.2 }} onClick={() => onOpenChange(false)} />
          <motion.nav
            role="dialog"
            aria-modal="true"
            aria-label="Navigation"
            initial={{ x: reduce ? 0 : off, opacity: reduce ? 0 : 1 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: reduce ? 0 : off, opacity: reduce ? 0 : 1 }}
            transition={{ duration: reduce ? 0 : 0.24, ease: [0.32, 0.72, 0, 1] }}
            className={cn("absolute inset-y-0 flex w-64 max-w-[85%] flex-col border-border bg-card p-2 shadow-lg", side === "left" ? "left-0 border-r" : "right-0 border-l")}
          >
            <div className="flex h-11 items-center justify-between px-2">
              <span className="text-sm font-semibold text-foreground">{heading}</span>
              <button type="button" aria-label="Close navigation" onClick={() => onOpenChange(false)} className="inline-flex h-11 w-11 items-center justify-center rounded-md text-muted-foreground [@media(hover:hover)]:hover:bg-muted [@media(hover:hover)]:hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                <XIcon className="h-4 w-4" />
              </button>
            </div>
            <ul className="m-0 flex min-h-0 flex-1 list-none flex-col gap-0.5 overflow-y-auto p-0">
              {items.map((it, i) => (
                <li key={it.id}>
                  <button ref={i === 0 ? first : undefined} type="button" disabled={it.disabled} aria-current={it.id === cur ? "page" : undefined} onClick={() => { setCur(it.id); onOpenChange(false); }} className={cn("flex h-11 w-full items-center gap-2.5 rounded-md px-2.5 text-left text-sm transition-[color,background-color,transform] duration-100 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", it.id === cur ? "bg-muted font-medium text-foreground" : "text-muted-foreground [@media(hover:hover)]:hover:bg-muted [@media(hover:hover)]:hover:text-foreground")}>
                    {it.icon && <span className="shrink-0 [&>svg]:h-4 [&>svg]:w-4">{it.icon}</span>}
                    <span className="flex-1 truncate">{it.label}</span>
                    {it.badge != null && <span className="text-xs tabular-nums text-muted-foreground">{it.badge}</span>}
                  </button>
                </li>
              ))}
            </ul>
          </motion.nav>
        </div>
      )}
    </AnimatePresence>
  );
});
DrawerSidebar.displayName = "DrawerSidebar";

export { DrawerSidebar };
