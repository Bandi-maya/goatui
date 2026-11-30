"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import type { NavItem } from "./nav-types";

export interface FloatingPillSidebarProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange" | "defaultValue"> {
  items: readonly NavItem[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
}

/** Floating rounded nav. A single pill springs between items; arrow keys move focus. */
const FloatingPillSidebar = React.forwardRef<HTMLElement, FloatingPillSidebarProps>(
  ({ items, value, defaultValue, onValueChange, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const group = React.useId();
    const [inner, setInner] = React.useState(defaultValue ?? items[0]?.id);
    const active = value ?? inner;
    const refs = React.useRef<Array<HTMLButtonElement | null>>([]);

    const pick = (id: string) => {
      if (value === undefined) setInner(id);
      onValueChange?.(id);
    };
    const onKey = (e: React.KeyboardEvent, i: number) => {
      const d = e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0;
      if (!d) return;
      e.preventDefault();
      refs.current[(i + d + items.length) % items.length]?.focus();
    };

    return (
      <nav ref={ref} aria-label="Sidebar" className={cn("w-56 max-w-full rounded-md border border-border bg-card p-1.5 shadow-sm", className)} {...props}>
        <ul className="flex flex-col gap-0.5">
          {items.map((it, i) => {
            const on = it.id === active;
            return (
              <li key={it.id} className="relative">
                {on && (
                  <motion.span
                    layoutId={`${group}-pill`}
                    aria-hidden
                    className="absolute inset-0 rounded-md bg-primary"
                    transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                <button
                  ref={(el) => {
                    refs.current[i] = el;
                  }}
                  type="button"
                  disabled={it.disabled}
                  aria-current={on ? "page" : undefined}
                  onClick={() => pick(it.id)}
                  onKeyDown={(e) => onKey(e, i)}
                  className={cn(
                    "relative z-10 flex h-10 w-full items-center gap-3 rounded-md px-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-40",
                    on ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {it.icon && <span className="flex h-5 w-5 shrink-0 items-center justify-center">{it.icon}</span>}
                  <span className="min-w-0 flex-1 truncate text-left">{it.label}</span>
                  {it.badge != null && <span className="text-[11px] tabular-nums opacity-80">{it.badge}</span>}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    );
  }
);
FloatingPillSidebar.displayName = "FloatingPillSidebar";

export { FloatingPillSidebar };
