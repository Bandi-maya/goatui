"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface SplitMenuItem {
  label: string;
  onSelect?: () => void;
}

export interface SplitMenuButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onSelect"> {
  /** Primary action label. */
  label: string;
  /** Menu actions behind the chevron. */
  items: SplitMenuItem[];
  /** Primary action. */
  onAction?: () => void;
}

/** A primary action joined to a chevron that opens a small menu. */
const SplitMenuButton = React.forwardRef<HTMLDivElement, SplitMenuButtonProps>(
  ({ label, items, onAction, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [open, setOpen] = React.useState(false);
    const root = React.useRef<HTMLDivElement | null>(null);

    React.useEffect(() => {
      if (!open) return;
      const onDoc = (e: MouseEvent) => {
        if (root.current && !root.current.contains(e.target as Node)) setOpen(false);
      };
      const onKey = (e: KeyboardEvent) => {
        if (e.key === "Escape") setOpen(false);
      };
      document.addEventListener("mousedown", onDoc);
      document.addEventListener("keydown", onKey);
      return () => {
        document.removeEventListener("mousedown", onDoc);
        document.removeEventListener("keydown", onKey);
      };
    }, [open]);

    return (
      <div
        ref={(node) => {
          root.current = node;
          if (typeof ref === "function") ref(node);
          else if (ref) ref.current = node;
        }}
        className={cn("relative inline-flex", className)}
      >
        <button
          type="button"
          className="rounded-l-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          onClick={onAction}
          {...(props as object)}
        >
          {label}
        </button>
        <button
          type="button"
          aria-haspopup="menu"
          aria-expanded={open}
          aria-label="More actions"
          className="rounded-r-md border-l border-primary-foreground/25 bg-primary px-2.5 text-primary-foreground hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          onClick={() => setOpen((o) => !o)}
        >
          <motion.svg
            width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"
            animate={reduce ? {} : { rotate: open ? 180 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <path d="M3.5 5.5L7 9l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </motion.svg>
        </button>
        {open ? (
          <motion.ul
            role="menu"
            className="absolute right-0 top-full z-20 mt-1 min-w-[180px] overflow-hidden rounded-md border border-border bg-popover py-1 shadow-lg"
            initial={reduce ? {} : { opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
          >
            {items.map((item) => (
              <li key={item.label} role="none">
                <button
                  type="button"
                  role="menuitem"
                  className="block w-full px-3.5 py-2 text-left text-sm text-popover-foreground hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:bg-accent"
                  onClick={() => {
                    setOpen(false);
                    item.onSelect?.();
                  }}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </motion.ul>
        ) : null}
      </div>
    );
  }
);
SplitMenuButton.displayName = "SplitMenuButton";

export { SplitMenuButton };
