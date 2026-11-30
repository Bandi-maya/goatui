"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "../lib/utils";
import { springSnappy, type LoaderBaseProps } from "../lib/loader-utils";

const TONES = [
  "bg-primary/10 text-primary",
  "bg-warning/15 text-warning",
  "bg-warning/25 text-warning",
  "bg-destructive/10 text-destructive",
];

export interface PriorityTagProps extends Omit<LoaderBaseProps, "children" | "onToggle" | "onChange" | "value"> {
  /** Level labels, low to high. 2 to 4 levels. */
  levels?: string[];
  /** Zero-based current level. */
  value: number;
  /** Called with the next level when pressed. */
  onValueChange?: (next: number) => void;
}

/** Priority tag that morphs through its levels on press. The top level shakes. */
export const PriorityTag = React.forwardRef<HTMLDivElement, PriorityTagProps>(
  ({ levels = ["Low", "Medium", "High", "Urgent"], value, onValueChange, className, ...props }, ref) => {
    const i = Math.max(0, Math.min(levels.length - 1, value));
    const maxed = i === levels.length - 1;
    return (
      <div ref={ref} className={cn("inline-block", className)} {...props}>
        <motion.button
          type="button"
          layout
          onClick={() => onValueChange?.((i + 1) % levels.length)}
          animate={{ x: maxed ? [0, -3, 3, -2, 2, 0] : 0 }}
          transition={{ ...springSnappy, x: { duration: 0.35 } }}
          aria-label={`Priority: ${levels[i]}. Press to change.`}
          className={cn(
            "flex appearance-none items-center gap-2 rounded-full border-0 px-3.5 py-1.5 text-xs font-bold outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring",
            TONES[i % TONES.length]
          )}
        >
          <span className="flex items-end gap-[3px]" aria-hidden="true">
            {[0, 1, 2, 3].map((b) => (
              <motion.i
                key={b}
                style={{ height: 6 + b * 4 }}
                animate={{ opacity: b <= i ? 1 : 0.25, scaleY: b <= i ? 1 : 0.7 }}
                transition={springSnappy}
                className="w-[3px] rounded-[1px] bg-current"
              />
            ))}
          </span>
          <span className="relative inline-grid h-4 overflow-hidden">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span key={levels[i]} initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -12, opacity: 0 }} transition={springSnappy}>
                {levels[i]}
              </motion.span>
            </AnimatePresence>
          </span>
        </motion.button>
      </div>
    );
  }
);
PriorityTag.displayName = "PriorityTag";
