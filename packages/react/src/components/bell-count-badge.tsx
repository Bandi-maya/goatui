"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { BellIcon } from "../lib/icons";
import { springSnappy, type LoaderBaseProps } from "../lib/loader-utils";

export interface BellCountBadgeProps extends Omit<LoaderBaseProps, "children" | "onToggle"> {
  /** Unread count. 0 hides the badge. */
  count: number;
  /** Counts above this show as "{max}+". */
  max?: number;
}

/** Notification bell that rings when the count goes up. */
export const BellCountBadge = React.forwardRef<HTMLDivElement, BellCountBadgeProps>(
  ({ count, max = 99, className, ...props }, ref) => {
    const rm = useReducedMotion();
    const prev = React.useRef(count);
    const [ring, setRing] = React.useState(0);
    React.useEffect(() => {
      if (count > prev.current && !rm) setRing((r) => r + 1);
      prev.current = count;
    }, [count, rm]);
    const text = count > max ? `${max}+` : String(count);
    return (
      <div ref={ref} className={cn("relative inline-grid size-11 place-items-center rounded-full border border-border bg-card text-foreground", className)} {...props}>
        <motion.span
          key={ring}
          className="grid place-items-center"
          style={{ transformOrigin: "50% 12%" }}
          initial={false}
          animate={{ rotate: ring ? [0, -22, 18, -12, 8, -3, 0] : 0 }}
          transition={{ duration: ring ? 0.7 : 0, ease: "easeOut" }}
        >
          <BellIcon width={22} height={22} />
        </motion.span>
        <AnimatePresence>
          {count > 0 && (
            <motion.span
              role="status"
              aria-label={`${count} notifications`}
              className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-destructive px-1 text-[10px] font-bold tabular-nums text-destructive-foreground"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              transition={springSnappy}
            >
              {text}
            </motion.span>
          )}
        </AnimatePresence>
      </div>
    );
  }
);
BellCountBadge.displayName = "BellCountBadge";
