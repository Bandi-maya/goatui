"use client";

import * as React from "react";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";
import { cn } from "../lib/utils";

export interface BackToTopRingProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  /** Show the button after this many px scrolled. */
  threshold?: number;
  /** Ring diameter in px. */
  size?: number;
}

const R = 20;
const CIRC = 2 * Math.PI * R;

/** A floating button that scrolls back to the top; its ring fills with page progress. */
const BackToTopRing = React.forwardRef<HTMLButtonElement, BackToTopRingProps>(
  ({ threshold = 300, size = 52, className, onClick, "aria-label": ariaLabel, ...props }, ref) => {
    const reduce = useReducedMotion();
    const { scrollYProgress, scrollY } = useScroll();
    const [visible, setVisible] = React.useState(false);
    const [progress, setProgress] = React.useState(0);

    useMotionValueEvent(scrollY, "change", (y) => setVisible(y > threshold));
    useMotionValueEvent(scrollYProgress, "change", (p) => setProgress(Math.max(0, Math.min(1, p))));

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      onClick?.(e);
      try {
        window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
      } catch {
        window.scrollTo(0, 0);
      }
    };

    return (
      <AnimatePresence>
        {visible ? (
          <motion.button
            ref={ref}
            type="button"
            aria-label={ariaLabel ?? "Back to top"}
            className={cn(
              "fixed bottom-6 right-6 z-40 grid place-items-center rounded-full border border-border bg-card text-foreground shadow-lg",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
              className
            )}
            style={{ width: size, height: size }}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={handleClick}
            {...(props as object)}
          >
            <svg width={size - 8} height={size - 8} viewBox="0 0 48 48" className="absolute inset-0 m-auto" aria-hidden="true">
              <circle cx="24" cy="24" r={R} fill="none" stroke="hsl(var(--border))" strokeWidth="3" />
              <circle
                cx="24" cy="24" r={R} fill="none" stroke="hsl(var(--primary))" strokeWidth="3" strokeLinecap="round"
                strokeDasharray={CIRC}
                strokeDashoffset={CIRC * (1 - progress)}
                transform="rotate(-90 24 24)"
              />
            </svg>
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M8 12.5v-9M3.5 8L8 3.5 12.5 8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </motion.button>
        ) : null}
      </AnimatePresence>
    );
  }
);
BackToTopRing.displayName = "BackToTopRing";

export { BackToTopRing };
