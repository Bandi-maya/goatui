"use client";

import * as React from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { ChevronDownIcon } from "../lib/select-shared";

export interface DropdownProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  label?: string;
  items?: string[];
  onSelect?: (item: string) => void;
}

const DEFAULT_ITEMS = ["Profile", "Billing", "Team settings", "Sign out"];

/** Minimal dropdown menu: a button that opens a small action list. Migration of gallery prim Dropdown. */
const Dropdown = React.forwardRef<HTMLDivElement, DropdownProps>(
  ({ label = "Account", items = DEFAULT_ITEMS, onSelect, className, ...props }, ref) => {
    const [open, setOpen] = React.useState(false);
    const [picked, setPicked] = React.useState<string | null>(null);
    const root = React.useRef<HTMLDivElement>(null);
    const reduce = useReducedMotion();

    React.useEffect(() => {
      if (!open) return;
      const onDown = (e: MouseEvent) => {
        if (!root.current?.contains(e.target as Node)) setOpen(false);
      };
      const onKey = (e: KeyboardEvent) => {
        if (e.key === "Escape") setOpen(false);
      };
      document.addEventListener("mousedown", onDown);
      document.addEventListener("keydown", onKey);
      return () => {
        document.removeEventListener("mousedown", onDown);
        document.removeEventListener("keydown", onKey);
      };
    }, [open]);

    return (
      <div ref={ref} className={cn("relative inline-block text-left", className)} {...props}>
        <div ref={root} className="contents">
          <button
            type="button"
            aria-haspopup="menu"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            className={cn(
              "inline-flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-2 text-sm font-semibold text-foreground transition-[transform,background-color] duration-150 ease-out hover:bg-muted active:scale-[0.97]",
              FOCUS_RING
            )}
          >
            <span className="break-words">{picked ?? label}</span>
            <ChevronDownIcon size={16} className={cn("transition-transform duration-200 ease-out", open && "rotate-180")} />
          </button>
          <AnimatePresence>
            {open ? (
              <motion.ul
                role="menu"
                initial={reduce ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="absolute left-0 top-full z-20 mt-2 min-w-[12rem] overflow-hidden rounded-xl border border-border bg-popover p-1 text-popover-foreground shadow-lg"
              >
                {items.map((item) => (
                  <li key={item} role="none">
                    <button
                      role="menuitem"
                      type="button"
                      onClick={() => {
                        setPicked(item);
                        onSelect?.(item);
                        setOpen(false);
                      }}
                      className={cn(
                        "flex w-full items-center rounded-lg px-3 py-2 text-left text-sm text-foreground transition-colors duration-150 hover:bg-muted",
                        FOCUS_RING
                      )}
                    >
                      {item}
                    </button>
                  </li>
                ))}
              </motion.ul>
            ) : null}
          </AnimatePresence>
        </div>
      </div>
    );
  }
);
Dropdown.displayName = "Dropdown";

export { Dropdown };
