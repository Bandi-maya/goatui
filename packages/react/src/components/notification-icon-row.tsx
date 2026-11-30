"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "../lib/utils";
import { springSnappy, type LoaderBaseProps } from "../lib/loader-utils";

export interface NotificationIconItem {
  key: string;
  label: string;
  icon: React.ReactNode;
  count: number;
}

export interface NotificationIconRowProps extends Omit<LoaderBaseProps, "children" | "onToggle"> {
  /** Icons with counts. */
  items: NotificationIconItem[];
  /** Called when an icon is pressed. */
  onItemClick?: (key: string) => void;
  /** Counts above this show as "{max}+". */
  max?: number;
}

/** Row of icon buttons with springing count badges. */
export const NotificationIconRow = React.forwardRef<HTMLDivElement, NotificationIconRowProps>(
  ({ items, onItemClick, max = 99, className, ...props }, ref) => (
    <div ref={ref} role="toolbar" aria-label="Notifications" className={cn("inline-flex gap-3", className)} {...props}>
      {items.map((it) => (
        <motion.button
          key={it.key}
          type="button"
          whileTap={{ scale: 0.92 }}
          transition={springSnappy}
          aria-label={`${it.label}${it.count > 0 ? `, ${it.count} new` : ""}`}
          onClick={() => onItemClick?.(it.key)}
          className="relative grid size-11 appearance-none place-items-center rounded-full border border-border bg-card p-0 text-foreground outline-none transition-colors hover:bg-secondary focus-visible:ring-2 focus-visible:ring-ring"
        >
          {it.icon}
          <AnimatePresence>
            {it.count > 0 && (
              <motion.span
                className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-primary px-1 text-[10px] font-bold tabular-nums text-primary-foreground"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
                transition={springSnappy}
                aria-hidden="true"
              >
                {it.count > max ? `${max}+` : it.count}
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      ))}
    </div>
  )
);
NotificationIconRow.displayName = "NotificationIconRow";
