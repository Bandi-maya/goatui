"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface ScrollHintChevronProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  /** Text above the chevron; empty string hides it. */
  label?: string;
  /** Element id to scroll to; omit to scroll one viewport down. */
  targetId?: string;
}

/** A gently bobbing chevron inviting the first scroll. */
const ScrollHintChevron = React.forwardRef<HTMLButtonElement, ScrollHintChevronProps>(
  ({ label = "Scroll", targetId, className, onClick, ...props }, ref) => {
    const reduce = useReducedMotion();
    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      onClick?.(e);
      const target = targetId ? document.getElementById(targetId) : null;
      if (target && typeof target.scrollIntoView === "function") {
        target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      } else if (!target && typeof window.scrollTo === "function") {
        try {
          window.scrollTo({ top: window.innerHeight, behavior: reduce ? "auto" : "smooth" });
        } catch {
          /* older browsers */
        }
      }
    };
    return (
      <button
        ref={ref}
        type="button"
        aria-label={label ? `${label} to continue` : "Scroll to continue"}
        className={cn(
          "inline-flex flex-col items-center gap-1 text-muted-foreground transition-colors hover:text-foreground",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          className
        )}
        onClick={handleClick}
        {...props}
      >
        {label ? <span className="text-xs font-medium uppercase tracking-widest">{label}</span> : null}
        <motion.svg
          width="22" height="22" viewBox="0 0 22 22" aria-hidden="true"
          animate={reduce ? {} : { y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <path d="M4 8l7 7 7-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </motion.svg>
      </button>
    );
  }
);
ScrollHintChevron.displayName = "ScrollHintChevron";

export { ScrollHintChevron };
