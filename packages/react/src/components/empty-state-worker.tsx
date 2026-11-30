"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { TAP } from "../lib/date-shared";

export interface EmptyStatePropsWorker extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Visual: any ReactNode (icon, image). */
  icon?: React.ReactNode;
  title?: string;
  message?: string;
  hint?: string;
  actionLabel?: string;
  onAction?: () => void;
}

/** Migration of gallery EmptyStateWorker (app/components/ui/empty-state). */
export const EmptyStateWorker = React.forwardRef<HTMLDivElement, EmptyStatePropsWorker>(function EmptyStateWorker(
  { className, icon, title = "Nothing here yet", message = "Add your first item to get started.", hint, actionLabel, onAction, ...props }, ref
) {
  const reduceMotion = useReducedMotion();
  return (
    <div
      ref={ref}
      role="status"
      className={cn(
        "relative flex min-h-[240px] flex-col items-center justify-center gap-3 overflow-hidden rounded-2xl border border-dashed border-border bg-muted/30 p-8 text-center",
        className
      )}
      {...props}
    >
      {icon && <span className="text-muted-foreground" aria-hidden>{icon}</span>}
      <motion.h3
        initial={reduceMotion ? false : { opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-lg font-semibold text-foreground"
      >
        {title}
      </motion.h3>
      <p className="max-w-sm text-sm text-muted-foreground">{message}</p>
      {hint && <p className="text-xs text-muted-foreground/70">{hint}</p>}
      {actionLabel && onAction && (
        <motion.button
          type="button"
          whileTap={reduceMotion ? undefined : TAP}
          onClick={onAction}
          className={cn(
            "mt-1 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90",
            FOCUS_RING
          )}
        >
          {actionLabel}
        </motion.button>
      )}
    </div>
  );
});
