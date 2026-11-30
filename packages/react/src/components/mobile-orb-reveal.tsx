"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { MenuIcon } from "../lib/nav-icons";
import { XIcon } from "../lib/icons";
import { NavLink } from "../lib/nav-link";
import { useControllable } from "../lib/use-controllable";
import type { NavItem } from "./nav-types";

export interface MobileOrbRevealProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  brand: React.ReactNode;
  items: readonly NavItem[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  children?: React.ReactNode;
}

/** A round button that opens a full-frame menu with a circular reveal and oversized links. Fills its parent. */
const MobileOrbReveal = React.forwardRef<HTMLDivElement, MobileOrbRevealProps>(({ brand, items, value, defaultValue, onValueChange, open, defaultOpen = false, onOpenChange, children, className, ...props }, ref) => {
  const reduce = useReducedMotion();
  const [cur, setCur] = useControllable(value, defaultValue ?? items[0]?.id ?? "", onValueChange);
  const [isOpen, setOpen] = useControllable(open, defaultOpen, onOpenChange);
  const origin = "calc(100% - 32px) 32px";
  return (
    <div ref={ref} onKeyDown={(e) => e.key === "Escape" && setOpen(false)} className={cn("relative h-full min-h-72 overflow-hidden bg-background", className)} {...props}>
      <header className="flex h-16 items-center justify-between px-4">
        <span className="font-semibold text-foreground">{brand}</span>
      </header>
      <div className="p-4 text-sm text-muted-foreground">{children}</div>
      <AnimatePresence>
        {isOpen && (
          <motion.nav
            aria-label="Menu"
            initial={reduce ? { opacity: 0 } : { clipPath: `circle(0px at ${origin})` }}
            animate={reduce ? { opacity: 1 } : { clipPath: `circle(150% at ${origin})` }}
            exit={reduce ? { opacity: 0 } : { clipPath: `circle(0px at ${origin})` }}
            transition={{ duration: reduce ? 0 : 0.42, ease: [0.32, 0.72, 0, 1] }}
            className="absolute inset-0 z-10 flex flex-col justify-center bg-card px-8 text-foreground"
          >
            <ul className="flex flex-col gap-1">
              {items.map((it, i) => (
                <motion.li key={it.id} initial={reduce ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: reduce ? 0 : 0.12 + i * 0.05, duration: 0.24, ease: [0.32, 0.72, 0, 1] }}>
                  <NavLink item={it} active={it.id === cur} onSelect={(id) => { setCur(id); setOpen(false); }} className={cn("block min-h-12 rounded-md py-1 text-left text-3xl font-semibold tracking-tight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", it.id === cur ? "opacity-100" : "opacity-60 hover:opacity-100")} />
                </motion.li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
      <button type="button" aria-label={isOpen ? "Close menu" : "Open menu"} aria-expanded={isOpen} onClick={() => setOpen(!isOpen)} className={cn("absolute right-4 top-3 z-20 flex h-12 w-12 items-center justify-center rounded-full shadow-md transition-colors duration-200 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ring-offset-background", isOpen ? "border border-border bg-background text-foreground" : "bg-primary text-primary-foreground")}>
        {isOpen ? <XIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
      </button>
    </div>
  );
});
MobileOrbReveal.displayName = "MobileOrbReveal";

export { MobileOrbReveal };
