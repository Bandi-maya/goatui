"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface HeartPopButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onToggle"> {
  /** Controlled liked state; omit for uncontrolled. */
  liked?: boolean;
  /** Initial liked state when uncontrolled. */
  defaultLiked?: boolean;
  /** Called with the next state. */
  onToggle?: (liked: boolean) => void;
  /** Accessible label. */
  ariaLabel?: string;
}

/** A like button that pops the heart and answers with one expanding ring. No sparks, no particles. */
const HeartPopButton = React.forwardRef<HTMLButtonElement, HeartPopButtonProps>(
  ({ liked, defaultLiked = false, onToggle, ariaLabel = "Like", className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [inner, setInner] = React.useState(defaultLiked);
    const isLiked = liked ?? inner;
    const [ring, setRing] = React.useState(0);
    return (
      <span className="relative inline-flex">
        <button
          ref={ref}
          type="button"
          aria-label={ariaLabel}
          aria-pressed={isLiked}
          className={cn("rounded-full p-2 outline-none focus-visible:ring-2 focus-visible:ring-ring", className)}
          onClick={() => {
            const next = !isLiked;
            if (liked === undefined) setInner(next);
            if (next && !reduce) setRing((r) => r + 1);
            onToggle?.(next);
          }}
          {...props}
        >
          <motion.svg
            viewBox="0 0 24 24"
            className={cn("h-5 w-5", isLiked ? "fill-destructive text-destructive" : "fill-none text-muted-foreground")}
            stroke="currentColor"
            strokeWidth={2}
            animate={reduce ? {} : { scale: isLiked ? [1, 1.35, 1] : 1 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21.2l7.8-7.8 1-1a5.5 5.5 0 0 0 0-7.8z" />
          </motion.svg>
        </button>
        {ring > 0 ? (
          <motion.span
            key={ring}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full border-2 border-destructive"
            initial={{ scale: 1, opacity: 0.7 }}
            animate={{ scale: 1.9, opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          />
        ) : null}
      </span>
    );
  }
);
HeartPopButton.displayName = "HeartPopButton";

export { HeartPopButton };
