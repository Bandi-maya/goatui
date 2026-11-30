"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface StaggerRevealGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Seconds between children. */
  stagger?: number;
  /** Reveal only the first time. */
  once?: boolean;
  /** Pixels each child rises from. */
  distance?: number;
  children: React.ReactNode;
}

/** Children fade and rise one after another when the group scrolls into view. Transform/opacity only. */
const StaggerRevealGroup = React.forwardRef<HTMLDivElement, StaggerRevealGroupProps>(
  ({ stagger = 0.08, once = true, distance = 16, className, children, ...props }, ref) => {
    const reduce = useReducedMotion();
    const items = React.Children.toArray(children);
    return (
      <div ref={ref} className={className} {...props}>
        {items.map((child, i) => (
          <motion.div
            key={i}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: distance }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once, amount: 0.3 }}
            transition={{ duration: 0.4, delay: reduce ? 0 : i * stagger, ease: "easeOut" }}
          >
            {child}
          </motion.div>
        ))}
      </div>
    );
  }
);
StaggerRevealGroup.displayName = "StaggerRevealGroup";

export { StaggerRevealGroup };
