"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { MenuIcon } from "../lib/nav-icons";
import { XIcon } from "../lib/icons";
import type { NavItem } from "./nav-types";

export interface ResponsiveNavProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange" | "defaultValue"> {
  brand: React.ReactNode;
  items: readonly NavItem[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  /** How the menu opens on narrow screens. */
  drawer?: "list" | "chips";
  /** Right-aligned slot, such as a button. */
  actions?: React.ReactNode;
}

/** Brand bar. Wide: inline links with a sliding underline. Narrow: a menu button opening a list or chip drawer. */
const ResponsiveNav = React.forwardRef<HTMLElement, ResponsiveNavProps>(
  ({ brand, items, value, defaultValue, onValueChange, drawer = "list", actions, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const group = React.useId();
    const [inner, setInner] = React.useState(defaultValue ?? items[0]?.id);
    const [open, setOpen] = React.useState(false);
    const active = value ?? inner;
    const pick = (id: string) => {
      if (value === undefined) setInner(id);
      onValueChange?.(id);
      setOpen(false);
    };

    return (
      <nav ref={ref} aria-label="Main" className={cn("relative w-full rounded-md border border-border bg-card text-card-foreground", className)} onKeyDown={(e) => e.key === "Escape" && setOpen(false)} {...props}>
        <div className="flex h-14 items-center justify-between gap-3 px-3 sm:px-4">
          <div className="flex min-w-0 items-center gap-2 text-sm font-semibold">{brand}</div>
          <ul className="hidden items-center gap-1 sm:flex">
            {items.map((it) => {
              const on = it.id === active;
              return (
                <li key={it.id} className="relative">
                  <button type="button" aria-current={on ? "page" : undefined} onClick={() => pick(it.id)} className={cn("relative h-10 rounded-md px-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", on ? "text-foreground" : "text-muted-foreground hover:text-foreground")}>
                    {it.label}
                    {on && <motion.span layoutId={`${group}-line`} aria-hidden className="absolute inset-x-2 bottom-0 h-0.5 rounded-full bg-primary" transition={reduce ? { duration: 0 } : { duration: 0.22, ease: [0.32, 0.72, 0, 1] }} />}
                  </button>
                </li>
              );
            })}
          </ul>
          <div className="flex items-center gap-2">
            <div className="hidden sm:block">{actions}</div>
            <button type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen((o) => !o)} className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:hidden">
              {open ? <XIcon className="h-4 w-4" /> : <MenuIcon className="h-4 w-4" />}
            </button>
          </div>
        </div>
        <AnimatePresence>
          {open && (
            <motion.div
              initial={reduce ? false : { opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18, ease: [0.32, 0.72, 0, 1] }}
              className="absolute inset-x-0 top-full z-20 mt-1 rounded-md border border-border bg-popover p-2 shadow-md sm:hidden"
            >
              {drawer === "list" ? (
                <ul className="flex flex-col">
                  {items.map((it) => (
                    <li key={it.id}>
                      <button type="button" aria-current={it.id === active ? "page" : undefined} onClick={() => pick(it.id)} className={cn("flex h-11 w-full items-center rounded-md px-3 text-left text-sm transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", it.id === active ? "font-semibold text-foreground" : "text-muted-foreground")}>
                        {it.label}
                      </button>
                    </li>
                  ))}
                  {actions && <li className="p-1 pt-2">{actions}</li>}
                </ul>
              ) : (
                <div className="flex flex-wrap gap-2 p-1">
                  {items.map((it) => (
                    <button key={it.id} type="button" aria-current={it.id === active ? "page" : undefined} onClick={() => pick(it.id)} className={cn("h-10 rounded-full px-4 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", it.id === active ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:text-foreground")}>
                      {it.label}
                    </button>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    );
  }
);
ResponsiveNav.displayName = "ResponsiveNav";

export { ResponsiveNav };
