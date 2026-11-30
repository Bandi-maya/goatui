"use client";

import * as React from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { cn } from "../lib/utils";

export interface RevealMaskDividerProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Label shown inside the opened band; empty string hides it. */
  label?: string;
  /** Band height class. */
  heightClassName?: string;
}

/** A section divider whose band wipes open from the center as it crosses the viewport. */
const RevealMaskDivider = React.forwardRef<HTMLDivElement, RevealMaskDividerProps>(
  ({ label = "", heightClassName = "h-24", className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const innerRef = React.useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: innerRef, offset: ["start end", "center center"] });
    const clip = useTransform(scrollYProgress, (v) => {
      const p = reduce ? 0 : (1 - Math.min(1, Math.max(0, v))) * 50;
      return `inset(0 ${p}% 0 ${p}%)`;
    });
    return (
      <div ref={ref} className={cn("relative", className)} {...props}>
        <motion.div
          ref={innerRef}
          className={cn("flex items-center justify-center bg-secondary", heightClassName)}
          style={{ clipPath: clip }}
        >
          {label ? <span className="text-sm font-medium tracking-wide text-secondary-foreground">{label}</span> : null}
        </motion.div>
      </div>
    );
  }
);
RevealMaskDivider.displayName = "RevealMaskDivider";

export { RevealMaskDivider };
