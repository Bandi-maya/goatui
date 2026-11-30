"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "../lib/utils";
import { springSnappy, type LoaderBaseProps } from "../lib/loader-utils";
import { CheckIcon } from "../lib/icons";

export interface FilterChipsProps extends Omit<LoaderBaseProps, "children" | "onToggle"> {
  /** Chip labels. */
  options: string[];
  /** Selected labels. */
  selected: string[];
  /** Called with the new selection. */
  onSelectedChange?: (selected: string[]) => void;
  /** Group label. */
  label?: string;
  /** Show the animated selection count. */
  showCount?: boolean;
  /** Clear button label. Omit to hide. */
  clearLabel?: string;
}

/** Multi-select filter chips with an animated count. */
export const FilterChips = React.forwardRef<HTMLDivElement, FilterChipsProps>(
  ({ options, selected, onSelectedChange, label = "Filters", showCount = true, clearLabel = "Clear", className, ...props }, ref) => {
    const toggle = (x: string) =>
      onSelectedChange?.(selected.includes(x) ? selected.filter((v) => v !== x) : [...selected, x]);
    return (
      <div ref={ref} className={cn("w-full max-w-96", className)} {...props}>
        <div className="flex flex-wrap gap-2" role="group" aria-label={label}>
          {options.map((x) => {
            const sel = selected.includes(x);
            return (
              <motion.button
                key={x}
                type="button"
                layout
                aria-pressed={sel}
                onClick={() => toggle(x)}
                whileTap={{ scale: 0.92 }}
                transition={springSnappy}
                className={cn(
                  "flex h-8 items-center gap-1 rounded-full border px-3 text-xs font-semibold outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring",
                  sel ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-foreground hover:bg-secondary"
                )}
              >
                <AnimatePresence initial={false}>
                  {sel && (
                    <motion.span
                      className="overflow-hidden"
                      initial={{ width: 0, opacity: 0, scale: 0.4 }}
                      animate={{ width: 16, opacity: 1, scale: 1 }}
                      exit={{ width: 0, opacity: 0, scale: 0.4 }}
                      transition={springSnappy}
                    >
                      <CheckIcon width={14} height={14} strokeWidth={3} />
                    </motion.span>
                  )}
                </AnimatePresence>
                <motion.span layout="position">{x}</motion.span>
              </motion.button>
            );
          })}
        </div>
        {showCount && (
          <div className="mt-3 flex items-center gap-3" aria-live="polite">
            <span className="flex items-baseline gap-1 text-xs text-muted-foreground">
              <span className="relative inline-grid h-4 overflow-hidden text-sm font-bold tabular-nums text-foreground">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.b key={selected.length} initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -12, opacity: 0 }} transition={springSnappy}>
                    {selected.length}
                  </motion.b>
                </AnimatePresence>
              </span>
              selected
            </span>
            {clearLabel && (
              <button
                type="button"
                className="appearance-none border-0 bg-transparent p-0 text-xs font-semibold text-primary transition-colors hover:text-primary/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-40"
                disabled={!selected.length}
                onClick={() => onSelectedChange?.([])}
              >
                {clearLabel}
              </button>
            )}
          </div>
        )}
      </div>
    );
  }
);
FilterChips.displayName = "FilterChips";
