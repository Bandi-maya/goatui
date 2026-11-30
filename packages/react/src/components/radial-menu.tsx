"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface RadialItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  disabled?: boolean;
}

export interface RadialMenuProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  items: readonly RadialItem[];
  onSelect?: (id: string) => void;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Distance of the items from the centre button in px. */
  radius?: number;
  /** Where the arc starts and ends, in degrees. 0 is right, -90 is up. */
  startAngle?: number;
  endAngle?: number;
  /** Label of the centre button. */
  label?: string;
  /** Content of the centre button. */
  trigger?: React.ReactNode;
}

/** Items fan out in an arc from a round button. Escape closes it, and each item keeps its text label for screen readers. */
const RadialMenu = React.forwardRef<HTMLDivElement, RadialMenuProps>(
  ({ items, onSelect, open, defaultOpen, onOpenChange, radius = 88, startAngle = -180, endAngle = 0, label = "Open menu", trigger = "+", className, ...props }, ref) => {
    const [inner, setInner] = React.useState(!!defaultOpen);
    const isOpen = open ?? inner;
    const set = (v: boolean) => {
      if (open === undefined) setInner(v);
      onOpenChange?.(v);
    };
    const reduce = useReducedMotion();
    const n = items.length;
    return (
      <div
        ref={ref}
        className={cn("relative grid place-items-center", className)}
        style={{ width: radius * 2 + 56, height: radius + 56 }}
        onKeyDown={(e) => e.key === "Escape" && set(false)}
        {...props}
      >
        <div role="menu" aria-label="Radial menu" aria-hidden={!isOpen} className="absolute bottom-0 left-1/2 size-0">
          {items.map((it, i) => {
            const deg = n === 1 ? (startAngle + endAngle) / 2 : startAngle + ((endAngle - startAngle) * i) / (n - 1);
            const a = (deg * Math.PI) / 180;
            return (
              <motion.button
                key={it.id}
                type="button"
                role="menuitem"
                aria-label={it.label}
                title={it.label}
                disabled={it.disabled}
                tabIndex={isOpen ? 0 : -1}
                initial={false}
                animate={{ x: isOpen ? Math.cos(a) * radius : 0, y: isOpen ? Math.sin(a) * radius - 28 : -28, opacity: isOpen ? 1 : 0, scale: isOpen ? 1 : 0.5 }}
                transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 30, delay: isOpen ? i * 0.03 : 0 }}
                style={{ pointerEvents: isOpen ? "auto" : "none", marginLeft: -22, marginTop: -22 }}
                onClick={() => {
                  onSelect?.(it.id);
                  set(false);
                }}
                className="absolute grid size-11 place-items-center rounded-full border border-border bg-card text-foreground shadow-md hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50"
              >
                <span aria-hidden>{it.icon}</span>
              </motion.button>
            );
          })}
        </div>
        <button
          type="button"
          aria-label={label}
          aria-haspopup="menu"
          aria-expanded={isOpen}
          onClick={() => set(!isOpen)}
          className="absolute bottom-0 left-1/2 grid size-14 -translate-x-1/2 place-items-center rounded-full bg-primary text-xl font-semibold text-primary-foreground shadow-lg transition-transform active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          <motion.span aria-hidden animate={{ rotate: isOpen ? 45 : 0 }} transition={reduce ? { duration: 0 } : undefined}>
            {trigger}
          </motion.span>
        </button>
      </div>
    );
  }
);
RadialMenu.displayName = "RadialMenu";

export { RadialMenu };
