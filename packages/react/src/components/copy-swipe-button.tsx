"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface CopySwipeButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Text placed on the clipboard. */
  text: string;
  /** Button label. */
  children: React.ReactNode;
}

/** Copies text and answers with one highlight swipe crossing the button; the label never changes. */
const CopySwipeButton = React.forwardRef<HTMLButtonElement, CopySwipeButtonProps>(
  ({ text, children, className, onClick, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [swipe, setSwipe] = React.useState(0);
    const [copied, setCopied] = React.useState(false);

    const copy = async () => {
      try {
        if (typeof navigator !== "undefined" && navigator.clipboard) {
          await navigator.clipboard.writeText(text);
        }
      } catch {
        /* clipboard unavailable */
      }
      setCopied(true);
      if (!reduce) setSwipe((s) => s + 1);
    };

    return (
      <button
        ref={ref}
        type="button"
        data-copied={copied}
        className={cn(
          "relative overflow-hidden rounded-lg border border-border bg-background px-5 py-2.5 text-sm font-medium text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring",
          className
        )}
        onClick={(e) => {
          void copy();
          onClick?.(e);
        }}
        {...props}
      >
        {children}
        {swipe > 0 ? (
          <motion.span
            key={swipe}
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 w-1/3 bg-[hsl(160_60%_45%/0.25)]"
            initial={{ x: "-120%" }}
            animate={{ x: "420%" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          />
        ) : null}
      </button>
    );
  }
);
CopySwipeButton.displayName = "CopySwipeButton";

export { CopySwipeButton };
