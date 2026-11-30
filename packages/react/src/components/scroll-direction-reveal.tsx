"use client";

import * as React from "react";
import { motion, useInView, useReducedMotion, useScroll, useMotionValueEvent } from "framer-motion";
import { cn } from "../lib/utils";

export interface ScrollDirectionRevealProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Content revealed on view. */
  children: React.ReactNode;
  /** Replay each time it enters view instead of once. */
  replay?: boolean;
}

/** Content slides in from the direction the page is scrolling: from below going down, from above going up. */
const ScrollDirectionReveal = React.forwardRef<HTMLDivElement, ScrollDirectionRevealProps>(
  ({ children, replay = false, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const innerRef = React.useRef<HTMLDivElement>(null);
    const inView = useInView(innerRef, { once: !replay, margin: "-10% 0px" });
    const { scrollY } = useScroll();
    const [dir, setDir] = React.useState(1);
    const last = React.useRef(0);
    useMotionValueEvent(scrollY, "change", (v) => {
      setDir(v >= last.current ? 1 : -1);
      last.current = v;
    });
    const hidden = { opacity: 0, y: 28 * dir };
    return (
      <div ref={ref} className={cn(className)} {...props}>
        <motion.div
          ref={innerRef}
          data-direction={dir}
          initial={reduce ? false : hidden}
          animate={inView ? { opacity: 1, y: 0 } : reduce ? {} : hidden}
          transition={{ duration: 0.45, ease: "easeOut" }}
        >
          {children}
        </motion.div>
      </div>
    );
  }
);
ScrollDirectionReveal.displayName = "ScrollDirectionReveal";

export { ScrollDirectionReveal };
