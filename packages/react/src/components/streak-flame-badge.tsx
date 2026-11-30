"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { FlameIcon } from "../lib/icons";
import { springSnappy, type LoaderBaseProps } from "../lib/loader-utils";

export interface StreakFlameBadgeProps extends Omit<LoaderBaseProps, "children" | "onToggle"> {
  /** Current streak in days. */
  count: number;
  /** A burst plays every time the streak reaches a multiple of this. */
  burstEvery?: number;
  /** Caption under the number. */
  caption?: string;
}

/** Streak badge. The flame grows hotter as the streak grows and bursts on milestones. */
export const StreakFlameBadge = React.forwardRef<HTMLDivElement, StreakFlameBadgeProps>(
  ({ count, burstEvery = 7, caption = "day streak", className, ...props }, ref) => {
    const rm = useReducedMotion();
    const prev = React.useRef(count);
    const [burst, setBurst] = React.useState(0);
    React.useEffect(() => {
      if (count > prev.current && count % burstEvery === 0 && !rm) setBurst((b) => b + 1);
      prev.current = count;
    }, [count, burstEvery, rm]);
    const heat = Math.min(1, count / 21);
    return (
      <div ref={ref} className={cn("relative inline-flex items-center gap-3 rounded-2xl border border-border bg-card px-4 py-3 text-foreground", className)} {...props}>
        <motion.span
          key={count}
          className="grid"
          initial={{ scale: 0.6, rotate: -14 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={springSnappy}
          style={{ color: `hsl(${28 - heat * 18} 95% ${52 - heat * 4}%)` }}
        >
          <FlameIcon width={28} height={28} fill="currentColor" />
        </motion.span>
        <span role="status" className="grid leading-tight">
          <span className="relative inline-grid h-6 overflow-hidden text-xl font-bold tabular-nums">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.b key={count} initial={{ y: 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -16, opacity: 0 }} transition={springSnappy}>
                {count}
              </motion.b>
            </AnimatePresence>
          </span>
          <small className="text-[11px] text-muted-foreground">{caption}</small>
        </span>
        {burst > 0 && (
          <span key={burst} className="pointer-events-none absolute left-9 top-1/2" aria-hidden="true">
            {Array.from({ length: 10 }).map((_, k) => {
              const a = (k / 10) * Math.PI * 2;
              return (
                <motion.i
                  key={k}
                  className="absolute size-1.5 rounded-full bg-warning"
                  initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                  animate={{ x: Math.cos(a) * 44, y: Math.sin(a) * 44, opacity: 0, scale: 0.3 }}
                  transition={{ type: "spring", stiffness: 90, damping: 14, opacity: { duration: 0.7 } }}
                />
              );
            })}
          </span>
        )}
      </div>
    );
  }
);
StreakFlameBadge.displayName = "StreakFlameBadge";
