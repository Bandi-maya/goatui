"use client";

import * as React from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { cn } from "../lib/utils";

export interface SectionColorShiftProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Background at the top of the section (any CSS color). */
  from: string;
  /** Background once the section has scrolled through. */
  to: string;
  children: React.ReactNode;
}

/** A section whose background blends between two colors as it scrolls through the viewport. */
const SectionColorShift = React.forwardRef<HTMLDivElement, SectionColorShiftProps>(
  ({ from, to, className, children, ...props }, ref) => {
    const reduce = useReducedMotion();
    const inner = React.useRef<HTMLDivElement | null>(null);
    const { scrollYProgress } = useScroll({
      target: inner as React.RefObject<HTMLElement>,
      offset: ["start end", "end start"],
    });
    const backgroundColor = useTransform(scrollYProgress, [0, 1], [from, to]);
    return (
      <motion.div
        ref={(node) => {
          (inner as React.MutableRefObject<HTMLDivElement | null>).current = node;
          if (typeof ref === "function") ref(node);
          else if (ref) ref.current = node;
        }}
        className={cn(className)}
        style={{ backgroundColor: reduce ? from : backgroundColor }}
        {...(props as object)}
      >
        {children}
      </motion.div>
    );
  }
);
SectionColorShift.displayName = "SectionColorShift";

export { SectionColorShift };
