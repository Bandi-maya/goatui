"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface TypingIndicatorProps extends React.HTMLAttributes<HTMLDivElement> {
  /** People typing. One name reads "Sam is typing", two read "Sam and Lee are typing", more read "3 people are typing". */
  names?: readonly string[];
}

const words = (n: readonly string[]) => (n.length === 0 ? "" : n.length === 1 ? `${n[0]} is typing` : n.length === 2 ? `${n[0]} and ${n[1]} are typing` : `${n.length} people are typing`);

/** A bubble with three dots that rise in turn, plus the typing sentence. With reduced motion the dots stand still. Renders nothing when no one is typing. */
const TypingIndicator = React.forwardRef<HTMLDivElement, TypingIndicatorProps>(({ names = [], className, ...props }, ref) => {
  const reduce = useReducedMotion();
  return (
    <div ref={ref} role="status" className={cn("inline-flex items-center gap-2", className)} {...props}>
      {names.length > 0 && (
        <>
          <span aria-hidden className="inline-flex items-center gap-1 rounded-md bg-muted px-3 py-3">
            {[0, 1, 2].map((k) => <motion.span key={k} className="block h-1.5 w-1.5 rounded-full bg-foreground" animate={reduce ? undefined : { y: [0, -4, 0], opacity: [0.5, 1, 0.5] }} transition={{ duration: 0.9, repeat: Infinity, delay: k * 0.15, ease: [0.32, 0.72, 0, 1] }} />)}
          </span>
          <span className="text-xs text-muted-foreground">{words(names)}</span>
        </>
      )}
    </div>
  );
});
TypingIndicator.displayName = "TypingIndicator";

export { TypingIndicator };
