"use client";

import * as React from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { cn } from "../lib/utils";

export interface ScrollFocusLinesProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Lines that sharpen one after another as the block scrolls through. */
  lines: string[];
}

function FocusLine({ text, index, count, progress, reduce }: { text: string; index: number; count: number; progress: MotionValue<number>; reduce: boolean }) {
  const start = index / count;
  const end = (index + 1) / count;
  const opacity = useTransform(progress, [start, end], [0.15, 1]);
  return (
    <motion.p
      className="text-xl font-medium leading-relaxed text-foreground"
      style={{ opacity: reduce ? 1 : opacity }}
    >
      {text}
    </motion.p>
  );
}

/** Each line rises out of a dim state as scroll progress reaches it, scroll-linked rather than triggered. */
const ScrollFocusLines = React.forwardRef<HTMLDivElement, ScrollFocusLinesProps>(
  ({ lines, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const innerRef = React.useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: innerRef, offset: ["start 0.8", "end 0.5"] });
    return (
      <div ref={ref} className={cn("space-y-4", className)} {...props}>
        <div ref={innerRef} className="space-y-4">
          {lines.map((line, i) => (
            <FocusLine key={i} text={line} index={i} count={lines.length} progress={scrollYProgress} reduce={!!reduce} />
          ))}
        </div>
      </div>
    );
  }
);
ScrollFocusLines.displayName = "ScrollFocusLines";

export { ScrollFocusLines };
