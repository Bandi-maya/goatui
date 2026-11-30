"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { MenuIcon } from "../lib/nav-icons";
import { XIcon } from "../lib/icons";
import { NavLink } from "../lib/nav-link";
import { useControllable } from "../lib/use-controllable";
import type { NavItem } from "./nav-types";

export interface GlassPillNavbarProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange" | "defaultValue"> {
  brand: React.ReactNode;
  items: readonly NavItem[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  /** Right-aligned slot, usually a call to action. */
  actions?: React.ReactNode;
}

/** Floating translucent pill with a thumb that slides behind the active link. Collapses to a menu button on narrow screens. */
const GlassPillNavbar = React.forwardRef<HTMLElement, GlassPillNavbarProps>(({ brand, items, value, defaultValue, onValueChange, actions, className, ...props }, ref) => {
  const reduce = useReducedMotion();
  const uid = React.useId();
  const [cur, setCur] = useControllable(value, defaultValue ?? items[0]?.id ?? "", onValueChange);
  const [open, setOpen] = React.useState(false);
  const link = "relative flex h-9 items-center rounded-full px-3.5 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
  return (
    <header className={cn("relative mx-auto w-full max-w-3xl", className)}>
      <nav ref={ref} aria-label="Primary" className="flex items-center gap-2 rounded-full border border-border bg-card/70 p-1.5 pl-4 shadow-sm backdrop-blur-md" {...props}>
        <span className="text-sm font-semibold text-foreground">{brand}</span>
        <ul className="ml-auto hidden items-center sm:flex">
          {items.map((it) => (
            <li key={it.id}>
              <NavLink item={it} active={it.id === cur} onSelect={setCur} className={cn(link, it.id === cur ? "text-foreground" : "text-muted-foreground hover:text-foreground")}>
                {it.id === cur && <motion.span layoutId={`gp-${uid}`} aria-hidden className="absolute inset-0 rounded-full bg-muted" transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 460, damping: 34 }} />}
                <span className="relative">{it.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
        {actions && <div className="ml-auto sm:ml-2">{actions}</div>}
        <button type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen((o) => !o)} className="inline-flex h-9 w-9 items-center justify-center rounded-full text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:hidden">
          {open ? <XIcon className="h-4 w-4" /> : <MenuIcon className="h-4 w-4" />}
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.ul initial={reduce ? false : { opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: reduce ? 0 : 0.18, ease: [0.32, 0.72, 0, 1] }} className="absolute inset-x-0 top-full z-20 mt-2 flex flex-col rounded-2xl border border-border bg-card/90 p-1.5 shadow-md backdrop-blur-md sm:hidden">
            {items.map((it) => (
              <li key={it.id}>
                <NavLink item={it} active={it.id === cur} onSelect={(id) => { setCur(id); setOpen(false); }} className={cn("flex h-11 w-full items-center rounded-xl px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", it.id === cur ? "bg-muted font-medium text-foreground" : "text-muted-foreground hover:bg-muted")} />
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
});
GlassPillNavbar.displayName = "GlassPillNavbar";

export { GlassPillNavbar };
