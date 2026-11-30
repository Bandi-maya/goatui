"use client";

import * as React from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { cn } from "../lib/utils";

export interface CursorFollowerLabelProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Text on the floating chip. */
  label: string;
  /** Area content the label follows the pointer over. */
  children?: React.ReactNode;
  /** Spring stiffness / damping for the follow. */
  stiffness?: number;
  damping?: number;
}

/** A small label chip springs after the pointer while it is over the area. */
const CursorFollowerLabel = React.forwardRef<HTMLDivElement, CursorFollowerLabelProps>(
  ({ label, children, stiffness = 350, damping = 28, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [inside, setInside] = React.useState(false);
    const mx = useMotionValue(0);
    const my = useMotionValue(0);
    const x = useSpring(mx, { stiffness, damping });
    const y = useSpring(my, { stiffness, damping });

    return (
      <div
        ref={ref}
        className={cn("relative overflow-hidden rounded-md border border-border bg-muted/30", className)}
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          mx.set(e.clientX - r.left);
          my.set(e.clientY - r.top);
        }}
        onPointerEnter={() => setInside(true)}
        onPointerLeave={() => setInside(false)}
        {...props}
      >
        {children}
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 z-10 rounded-full bg-primary px-2.5 py-1 text-[10px] font-semibold text-primary-foreground shadow-md"
          style={{ x, y, translateX: "-50%", translateY: "-140%" }}
          initial={false}
          animate={{ opacity: inside && !reduce ? 1 : 0, scale: inside && !reduce ? 1 : 0.8 }}
          transition={{ duration: 0.18 }}
        >
          {label}
        </motion.span>
      </div>
    );
  }
);
CursorFollowerLabel.displayName = "CursorFollowerLabel";

export { CursorFollowerLabel };
