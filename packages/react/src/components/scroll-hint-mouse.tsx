"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface ScrollHintMouseProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Text under the mouse; empty string hides it. */
  label?: string;
  /** Element id to scroll to; omit to scroll one viewport down. */
  targetId?: string;
}

/** A mouse outline with a wheel dot that drifts down, inviting the first scroll. */
const ScrollHintMouse = React.forwardRef<HTMLDivElement, ScrollHintMouseProps>(
  ({ label = "Scroll", targetId, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const go = () => {
      if (targetId) {
        const el = document.getElementById(targetId);
        if (el && typeof el.scrollIntoView === "function") {
          el.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
          return;
        }
      }
      if (typeof window.scrollTo === "function") {
        window.scrollTo({ top: window.innerHeight, behavior: reduce ? "auto" : "smooth" });
      }
    };
    return (
      <div ref={ref} className={cn("flex flex-col items-center gap-2", className)} {...props}>
        <button
          type="button"
          aria-label={label ? `${label} to next section` : "Scroll to next section"}
          onClick={go}
          className="flex h-12 w-8 items-start justify-center rounded-full border-2 border-muted-foreground/60 p-1.5"
        >
          <motion.span
            aria-hidden="true"
            className="block h-2.5 w-1 rounded-full bg-muted-foreground"
            animate={reduce ? {} : { y: [0, 14, 0], opacity: [1, 0.2, 1] }}
            transition={reduce ? undefined : { duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </button>
        {label ? <span className="text-xs text-muted-foreground">{label}</span> : null}
      </div>
    );
  }
);
ScrollHintMouse.displayName = "ScrollHintMouse";

export { ScrollHintMouse };
