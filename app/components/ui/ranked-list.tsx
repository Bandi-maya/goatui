"use client";

import * as React from "react";
import { clsx } from "clsx";
import { motion, useReducedMotion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { CrownIcon } from "@hugeicons/core-free-icons";

export interface RankedItem {
  id: string | number;
  name: string;
  detail?: string;
  score: number;
  delta?: number; // positions moved since last period
}

export interface RankedListProps extends React.HTMLAttributes<HTMLDivElement> {
  items?: RankedItem[];
  title?: string;
}

// Kowalski motion rules: fast ease-out, no bounce.
const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];
const ROW = { duration: 0.18, ease: EASE_OUT };

function defaultItems(): RankedItem[] {
  return [
    { id: 1, name: "Maya", detail: "38 components", score: 482, delta: 2 },
    { id: 2, name: "Arjun", detail: "31 components", score: 415, delta: 0 },
    { id: 3, name: "Ravi", detail: "24 components", score: 357, delta: 1 },
    { id: 4, name: "Isha", detail: "19 components", score: 298, delta: -2 },
    { id: 5, name: "Dev", detail: "12 components", score: 201, delta: 0 },
  ];
}

function initials(name: string) {
  return name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

const RankedList = React.forwardRef<HTMLDivElement, RankedListProps>(
  ({ className, items = defaultItems(), title = "Top contributors", ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const max = Math.max(...items.map((i) => i.score), 1);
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
        <h3 className="mb-2.5 sm:mb-3 text-sm sm:text-base font-bold tracking-tight text-foreground">{title}</h3>
        <ol className="space-y-1">
          {items.map((item, rank) => (
            <motion.li
              key={item.id}
              initial={reduceMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...ROW, delay: reduceMotion ? 0 : rank * 0.04 }}
              className="flex items-center gap-2 sm:gap-2.5 rounded-lg px-2 py-2 transition-colors hover:bg-muted/60"
            >
              <span className="flex w-5 shrink-0 items-center justify-center">
                {rank === 0 ? (
                  <HugeiconsIcon icon={CrownIcon} size={14} className="text-amber-500" strokeWidth={2} />
                ) : (
                  <span className="text-[11px] sm:text-xs font-bold text-muted-foreground tabular-nums">{rank + 1}</span>
                )}
              </span>
              <span className="flex h-7 w-7 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-[10px] sm:text-[11px] font-bold text-primary">
                {initials(item.name)}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-xs sm:text-sm font-semibold text-foreground">{item.name}</span>
                {item.detail && (
                  <span className="hidden min-[420px]:block truncate text-[10px] sm:text-[11px] text-muted-foreground">{item.detail}</span>
                )}
              </span>
              {/* Score bar: shrinks with available width, never stretches layout */}
              <span className="hidden w-16 sm:w-20 shrink-0 items-center min-[420px]:flex">
                <span className="h-1 w-full overflow-hidden rounded-full bg-muted">
                  <motion.span
                    className="block h-full rounded-full bg-primary/70"
                    initial={false}
                    animate={{ width: `${Math.round((item.score / max) * 100)}%` }}
                    transition={reduceMotion ? { duration: 0 } : { duration: 0.3, ease: EASE_OUT }}
                  />
                </span>
              </span>
              <span className="flex shrink-0 flex-col items-end">
                <span className="text-xs sm:text-sm font-bold text-foreground tabular-nums">{item.score}</span>
                <span
                  className={clsx(
                    "text-[10px] sm:text-[11px] font-bold tabular-nums",
                    item.delta && item.delta > 0 && "text-emerald-600 dark:text-emerald-400",
                    item.delta && item.delta < 0 && "text-rose-600 dark:text-rose-400",
                    !item.delta && "text-muted-foreground/50"
                  )}
                >
                  {item.delta ? (item.delta > 0 ? `+${item.delta}` : item.delta) : "-"}
                </span>
              </span>
            </motion.li>
          ))}
        </ol>
      </div>
    );
  }
);
RankedList.displayName = "RankedList";

export default RankedList;
