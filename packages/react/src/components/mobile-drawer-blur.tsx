"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { MenuIcon } from "../lib/nav-icons";
import { NavLink } from "../lib/nav-link";
import { useControllable } from "../lib/use-controllable";
import type { NavItem } from "./nav-types";

export interface MobileDrawerBlurProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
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

/** Side drawer over a blurred page. Links rise in one after another. Fills its parent. */
const MobileDrawerBlur = React.forwardRef<HTMLDivElement, MobileDrawerBlurProps>(({ brand, items, value, defaultValue, onValueChange, open, defaultOpen = false, onOpenChange, children, className, ...props }, ref) => {
  const reduce = useReducedMotion();
  const [cur, setCur] = useControllable(value, defaultValue ?? items[0]?.id ?? "", onValueChange);
  const [isOpen, setOpen] = useControllable(open, defaultOpen, onOpenChange);
  return (
    <div ref={ref} onKeyDown={(e) => e.key === "Escape" && setOpen(false)} className={cn("relative flex h-full min-h-72 flex-col overflow-hidden bg-background", className)} {...props}>
      <header className="flex h-14 shrink-0 items-center gap-2 border-b border-border px-2">
        <button type="button" aria-label="Open menu" aria-expanded={isOpen} onClick={() => setOpen(true)} className="inline-flex h-11 w-11 items-center justify-center rounded-md text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><MenuIcon className="h-5 w-5" /></button>
        <span className="font-semibold text-foreground">{brand}</span>
      </header>
      <div className="min-h-0 flex-1 overflow-auto p-4 text-sm text-muted-foreground">{children}</div>
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div aria-hidden className="absolute inset-0 bg-background/40 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduce ? 0 : 0.2 }} onClick={() => setOpen(false)} />
            <motion.nav role="dialog" aria-modal="true" aria-label="Menu" initial={{ x: reduce ? 0 : "-100%", opacity: reduce ? 0 : 1 }} animate={{ x: 0, opacity: 1 }} exit={{ x: reduce ? 0 : "-100%", opacity: reduce ? 0 : 1 }} transition={{ duration: reduce ? 0 : 0.26, ease: [0.32, 0.72, 0, 1] }} className="absolute inset-y-0 left-0 w-64 max-w-[80%] border-r border-border bg-card p-3 shadow-lg">
              <p className="px-2 pb-2 pt-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">{brand}</p>
              <ul className="flex flex-col gap-0.5">
                {items.map((it, i) => (
                  <motion.li key={it.id} initial={reduce ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: reduce ? 0 : 0.08 + i * 0.04, duration: 0.2, ease: [0.32, 0.72, 0, 1] }}>
                    <NavLink item={it} active={it.id === cur} onSelect={(id) => { setCur(id); setOpen(false); }} className={cn("flex h-12 w-full items-center gap-3 rounded-md px-3 text-left text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", it.id === cur ? "bg-muted font-medium text-foreground" : "text-muted-foreground hover:bg-muted")}>
                      {it.icon && <span className="[&>svg]:h-5 [&>svg]:w-5">{it.icon}</span>}
                      {it.label}
                    </NavLink>
                  </motion.li>
                ))}
              </ul>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </div>
  );
});
MobileDrawerBlur.displayName = "MobileDrawerBlur";

export { MobileDrawerBlur };
