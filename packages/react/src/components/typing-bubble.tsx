"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "../lib/utils";
import { springSnappy, type LoaderBaseProps } from "../lib/loader-utils";

export interface TypingBubbleProps extends Omit<LoaderBaseProps, "children"> {
  /** Names of people typing. Empty hides the bubble. */
  names: string[];
}

function text(names: string[]) {
  if (names.length === 1) return `${names[0]} is typing`;
  if (names.length === 2) return `${names[0]} and ${names[1]} are typing`;
  return `${names[0]} and ${names.length - 1} others are typing`;
}

/** Chat bubble with three bouncing dots and a caption naming who is typing. */
export const TypingBubble = React.forwardRef<HTMLDivElement, TypingBubbleProps>(({ names, className, label, ...props }, ref) => (
  <div ref={ref} role="status" aria-live="polite" aria-label={label} className={cn("box-border w-full max-w-md", className)} {...props}>
    <AnimatePresence initial={false}>
      {names.length > 0 && (
        <motion.div key="t" className="flex items-center gap-2" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 6 }} transition={springSnappy}>
          <span aria-hidden="true" className="flex items-center gap-1 rounded-2xl rounded-bl-md bg-muted px-3 py-2.5">
            {[0, 1, 2].map((i) => (
              <motion.span key={i} className="block h-1.5 w-1.5 rounded-full bg-muted-foreground" animate={{ y: [0, -4, 0] }} transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.15, ease: "easeInOut" }} />
            ))}
          </span>
          <span className="text-xs text-muted-foreground">{text(names)}</span>
        </motion.div>
      )}
    </AnimatePresence>
  </div>
));
TypingBubble.displayName = "TypingBubble";
