"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface PageTransitionProps {
  /** Change this key when the page swaps; the old view exits and the new one enters. */
  transitionKey: string | number;
  /** Enter/exit style. */
  variant?: "fade" | "slide";
  /** Seconds for both phases. */
  duration?: number;
  className?: string;
  children: React.ReactNode;
}

/** Wraps routed content so page swaps fade or slide instead of cutting. Transform/opacity only. */
const PageTransition = ({ transitionKey, variant = "fade", duration = 0.25, className, children }: PageTransitionProps) => {
  const reduce = useReducedMotion();
  const slide = variant === "slide" && !reduce;
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={transitionKey}
        className={cn(className)}
        initial={{ opacity: 0, ...(slide ? { x: 24 } : {}) }}
        animate={{ opacity: 1, ...(slide ? { x: 0 } : {}) }}
        exit={{ opacity: 0, ...(slide ? { x: -24 } : {}) }}
        transition={{ duration: reduce ? 0.12 : duration, ease: "easeOut" }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
};
PageTransition.displayName = "PageTransition";

export { PageTransition };
