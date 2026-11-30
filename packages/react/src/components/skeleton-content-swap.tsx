"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { Skeleton } from "./skeleton";

export interface SkeletonContentSwapProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children" | "content"> {
  loading?: boolean;
  /** Custom skeleton; defaults to a title plus three lines. */
  skeleton?: React.ReactNode;
  children?: React.ReactNode;
}

const FADE = { duration: 0.22 };

const SkeletonContentSwap = React.forwardRef<HTMLDivElement, SkeletonContentSwapProps>(
  ({ loading = true, skeleton, children, className, ...props }, ref) => {
    const reduce = useReducedMotion();

    return (
      <div ref={ref} aria-busy={loading} className={cn("w-full max-w-md", className)} {...props}>
        <AnimatePresence mode="wait" initial={false}>
          {loading ? (
            <motion.div
              key="skeleton"
              data-testid="skeleton-swap-placeholder"
              initial={false}
              exit={reduce ? undefined : { opacity: 0 }}
              transition={reduce ? { duration: 0 } : FADE}
              aria-hidden
            >
              {skeleton ?? (
                <div className="grid gap-3 rounded-2xl border border-border bg-card p-5">
                  <Skeleton className="h-5 w-2/5" />
                  <Skeleton className="h-3.5 w-full" />
                  <Skeleton className="h-3.5 w-11/12" />
                  <Skeleton className="h-3.5 w-3/5" />
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="content"
              initial={reduce ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={reduce ? { duration: 0 } : FADE}
            >
              {children}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }
);
SkeletonContentSwap.displayName = "SkeletonContentSwap";

export { SkeletonContentSwap };
