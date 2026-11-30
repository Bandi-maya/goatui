"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { springBouncy } from "../lib/loader-utils";

export interface LoadingButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Busy state. Shows the spinner, swaps the label and blocks clicks. */
  loading?: boolean;
  /** Label shown while `loading`. */
  loadingLabel?: string;
}

/** Busy-state button. Keyboard accessible, exposes aria-busy. */
export const LoadingButton = React.forwardRef<HTMLButtonElement, LoadingButtonProps>(
  ({ loading = false, loadingLabel = "Saving…", children = "Save changes", className, onClick, type = "button", ...props }, ref) => {
    const rm = useReducedMotion();
    return (
      <button
        ref={ref}
        type={type}
        aria-busy={loading}
        aria-disabled={loading || props.disabled || undefined}
        className={cn(
          "inline-flex h-10 items-center gap-2 rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground transition-[background-color,transform] duration-150 hover:bg-primary/90 active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
          loading && "cursor-progress",
          className
        )}
        onClick={(e) => {
          if (loading) {
            e.preventDefault();
            return;
          }
          onClick?.(e);
        }}
        {...props}
      >
        <motion.span
          data-slot="spinner"
          aria-hidden="true"
          className="inline-block size-4 flex-none rounded-full border-2 border-primary-foreground/40 border-t-primary-foreground"
          animate={!loading ? { opacity: 0, scale: 0.6 } : rm ? { opacity: 1, scale: 1 } : { opacity: 1, scale: [1, 1.18], rotate: 360 }}
          transition={
            !loading || rm
              ? { duration: 0.25 }
              : {
                  rotate: { duration: 1.1, repeat: Infinity, ease: "linear" },
                  scale: { ...springBouncy, repeat: Infinity, repeatType: "reverse" },
                  opacity: { duration: 0.2 },
                }
          }
        />
        <motion.span className="whitespace-nowrap" animate={{ opacity: loading ? 0.72 : 1 }} transition={{ duration: 0.2 }}>
          {loading ? loadingLabel : children}
        </motion.span>
      </button>
    );
  }
);
LoadingButton.displayName = "LoadingButton";
