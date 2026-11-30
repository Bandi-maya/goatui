"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export type PageTransitionVariantWorker = "fade" | "slide" | "slide-up" | "scale" | "blur";

export interface PageTransitionPropsWorker extends Omit<React.HTMLAttributes<HTMLDivElement>, "onDrag" | "onDragStart" | "onDragEnd" | "onAnimationStart"> {
  /** Changing this key swaps the content with the transition, e.g. the route path. */
  transitionKey: string | number;
  variant?: PageTransitionVariantWorker;
  /** Seconds for each of the exit and the enter. */
  duration?: number;
  /**
   * Position of the page in an ordered flow, such as a wizard step. With the slide variant the page then slides
   * forward when the index rises and backward when it falls.
   */
  index?: number;
  /** "wait" finishes the exit before the enter. "sync" overlaps them. */
  mode?: "wait" | "sync";
}

const dist = 28;

/** Animates between pages or views when `transitionKey` changes. Reduced motion falls back to a plain fade. */
const PageTransitionWorker = React.forwardRef<HTMLDivElement, PageTransitionPropsWorker>(({ transitionKey, variant = "fade", duration = 0.25, index, mode = "wait", className, children, ...props }, ref) => {
  const reduce = useReducedMotion();
  const prev = React.useRef(index);
  const dir = index !== undefined && prev.current !== undefined && index < prev.current ? -1 : 1;
  React.useEffect(() => {
    prev.current = index;
  }, [index]);
  const v = reduce ? "fade" : variant;
  const states = {
    fade: { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } },
    slide: { initial: { opacity: 0, x: dist * dir }, animate: { opacity: 1, x: 0 }, exit: { opacity: 0, x: -dist * dir } },
    "slide-up": { initial: { opacity: 0, y: dist }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -dist / 2 } },
    scale: { initial: { opacity: 0, scale: 0.96 }, animate: { opacity: 1, scale: 1 }, exit: { opacity: 0, scale: 1.02 } },
    blur: { initial: { opacity: 0, filter: "blur(8px)" }, animate: { opacity: 1, filter: "blur(0px)" }, exit: { opacity: 0, filter: "blur(8px)" } },
  }[v];
  return (
    <AnimatePresence mode={mode === "wait" ? "wait" : "sync"} initial={false}>
      <motion.div ref={ref} key={transitionKey} data-variant={v} {...states} transition={{ duration, ease: [0.22, 1, 0.36, 1] }} className={cn(className)} {...props}>
        {children}
      </motion.div>
    </AnimatePresence>
  );
});
PageTransitionWorker.displayName = "PageTransitionWorker";
export { PageTransitionWorker };
