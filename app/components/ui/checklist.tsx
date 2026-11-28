"use client";

import * as React from "react";
import { clsx } from "clsx";
import { motion, useReducedMotion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { Tick01Icon } from "@hugeicons/core-free-icons";

export interface ChecklistItem {
  id: string | number;
  label: string;
  done?: boolean;
}

export interface ChecklistProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  items?: ChecklistItem[];
  title?: string;
  onChange?: (items: ChecklistItem[]) => void;
}

// Kowalski motion rules: fast ease-out, high damping, no bounce.
const SPRING = { type: "spring", stiffness: 500, damping: 34, mass: 0.6 } as const;

function defaultItems(): ChecklistItem[] {
  return [
    { id: 1, label: "Audit theme tokens", done: true },
    { id: 2, label: "Fix 360px spacing", done: true },
    { id: 3, label: "Record demo videos", done: false },
    { id: 4, label: "Write registry entries", done: false },
    { id: 5, label: "Ship harvest batch", done: false },
  ];
}

const Checklist = React.forwardRef<HTMLDivElement, ChecklistProps>(
  ({ className, items, title = "Launch checklist", onChange, ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [internal, setInternal] = React.useState<ChecklistItem[]>(items ?? defaultItems());
    const list = items ?? internal;

    const toggle = (id: ChecklistItem["id"]) => {
      const next = list.map((it) => (it.id === id ? { ...it, done: !it.done } : it));
      if (!items) setInternal(next);
      onChange?.(next);
    };

    const done = list.filter((it) => it.done).length;
    const pct = list.length ? Math.round((done / list.length) * 100) : 0;

    return (
      <div
        ref={ref}
        className={clsx(
          "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-4",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="mb-2 flex items-center justify-between gap-2">
          <h3 className="text-sm sm:text-base font-bold tracking-tight text-foreground">{title}</h3>
          <span className="whitespace-nowrap text-[10px] sm:text-[11px] font-bold text-muted-foreground tabular-nums">
            {done}/{list.length}
          </span>
        </div>
        {/* Progress track */}
        <div className="mb-3 h-1.5 w-full overflow-hidden rounded-full bg-muted">
          <motion.div
            className="h-full rounded-full bg-primary"
            initial={false}
            animate={{ width: `${pct}%` }}
            transition={reduceMotion ? { duration: 0 } : { duration: 0.25, ease: [0.32, 0.72, 0, 1] }}
          />
        </div>
        <ul className="space-y-1">
          {list.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => toggle(item.id)}
                aria-pressed={!!item.done}
                className="flex w-full items-center gap-2.5 rounded-lg px-2 py-2 text-left outline-none transition-colors hover:bg-muted/60 focus-visible:ring-2 focus-visible:ring-ring"
              >
                <motion.span
                  whileTap={reduceMotion ? undefined : { scale: 0.88 }}
                  transition={SPRING}
                  className={clsx(
                    "flex h-[18px] w-[18px] sm:h-5 sm:w-5 shrink-0 items-center justify-center rounded-md border-2 transition-colors duration-150",
                    item.done ? "border-primary bg-primary" : "border-border bg-transparent"
                  )}
                >
                  {item.done && (
                    <HugeiconsIcon icon={Tick01Icon} size={11} strokeWidth={2.5} className="text-primary-foreground" />
                  )}
                </motion.span>
                <span
                  className={clsx(
                    "min-w-0 flex-1 text-xs sm:text-sm transition-colors",
                    item.done ? "text-muted-foreground line-through" : "font-medium text-foreground"
                  )}
                >
                  {item.label}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    );
  }
);
Checklist.displayName = "Checklist";

export default Checklist;
