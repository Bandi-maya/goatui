"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { MenuIcon } from "../lib/nav-icons";
import { NavLink } from "../lib/nav-link";
import { useControllable } from "../lib/use-controllable";
import type { NavItem } from "./nav-types";

export interface MobileSheetNavProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  brand: React.ReactNode;
  items: readonly NavItem[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Page content rendered under the bar. */
  children?: React.ReactNode;
}

/** Top bar with a bottom sheet. Drag the sheet down, press the backdrop or Esc to close. Fills its parent. */
const MobileSheetNav = React.forwardRef<HTMLDivElement, MobileSheetNavProps>(({ brand, items, value, defaultValue, onValueChange, open, defaultOpen = false, onOpenChange, children, className, ...props }, ref) => {
  const reduce = useReducedMotion();
  const [cur, setCur] = useControllable(value, defaultValue ?? items[0]?.id ?? "", onValueChange);
  const [isOpen, setOpen] = useControllable(open, defaultOpen, onOpenChange);
  return (
    <div ref={ref} onKeyDown={(e) => e.key === "Escape" && setOpen(false)} className={cn("relative flex h-full min-h-72 flex-col overflow-hidden bg-background", className)} {...props}>
      <header className="flex h-14 shrink-0 items-center justify-between border-b border-border px-4">
        <span className="font-semibold text-foreground">{brand}</span>
        <button type="button" aria-label="Open menu" aria-expanded={isOpen} onClick={() => setOpen(true)} className="inline-flex h-11 w-11 items-center justify-center rounded-md text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><MenuIcon className="h-5 w-5" /></button>
      </header>
      <div className="min-h-0 flex-1 overflow-auto p-4 text-sm text-muted-foreground">{children}</div>
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div aria-hidden className="absolute inset-0 bg-foreground/40" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduce ? 0 : 0.2 }} onClick={() => setOpen(false)} />
            <motion.nav
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              drag="y"
              dragConstraints={{ top: 0, bottom: 0 }}
              dragElastic={{ top: 0, bottom: 0.4 }}
              onDragEnd={(_, info) => { if (info.offset.y > 80 || info.velocity.y > 500) setOpen(false); }}
              initial={{ y: reduce ? 0 : "100%", opacity: reduce ? 0 : 1 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: reduce ? 0 : "100%", opacity: reduce ? 0 : 1 }}
              transition={{ duration: reduce ? 0 : 0.26, ease: [0.32, 0.72, 0, 1] }}
              className="absolute inset-x-0 bottom-0 rounded-t-2xl border-t border-border bg-card px-3 pb-4 pt-2 shadow-lg"
            >
              <span aria-hidden className="mx-auto mb-2 block h-1 w-10 rounded-full bg-border" />
              <ul className="flex flex-col">
                {items.map((it) => (
                  <li key={it.id}>
                    <NavLink item={it} active={it.id === cur} onSelect={(id) => { setCur(id); setOpen(false); }} className={cn("flex h-12 w-full items-center gap-3 rounded-md px-3 text-left text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", it.id === cur ? "bg-muted font-medium text-foreground" : "text-muted-foreground hover:bg-muted")}>
                      {it.icon && <span className="[&>svg]:h-5 [&>svg]:w-5">{it.icon}</span>}
                      <span className="flex-1">{it.label}</span>
                      {it.badge != null && <span className="text-xs tabular-nums">{it.badge}</span>}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </div>
  );
});
MobileSheetNav.displayName = "MobileSheetNav";

export { MobileSheetNav };
