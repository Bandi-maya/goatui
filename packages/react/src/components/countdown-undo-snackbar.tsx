"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "../lib/utils";
import { springSnappy, type LoaderBaseProps } from "../lib/loader-utils";

export interface CountdownUndoSnackbarProps extends Omit<LoaderBaseProps, "children"> {
  /** Controlled visibility. */
  open: boolean;
  message: string;
  /** Milliseconds before onTimeout fires. */
  duration?: number;
  onUndo: () => void;
  /** Called when the countdown ends without undo. */
  onTimeout: () => void;
}

/** Snackbar with an Undo button and a draining bar. Pauses while hovered or focused. */
export const CountdownUndoSnackbar = React.forwardRef<HTMLDivElement, CountdownUndoSnackbarProps>(
  ({ open, message, duration = 5000, onUndo, onTimeout, className, label, ...props }, ref) => {
    const [paused, setPaused] = React.useState(false);
    const left = React.useRef(duration);
    const onTimeoutRef = React.useRef(onTimeout);
    onTimeoutRef.current = onTimeout;

    React.useEffect(() => {
      if (open) left.current = duration;
    }, [open, duration]);

    React.useEffect(() => {
      if (!open || paused) return;
      const start = Date.now();
      const id = window.setTimeout(() => onTimeoutRef.current(), left.current);
      return () => {
        window.clearTimeout(id);
        left.current = Math.max(0, left.current - (Date.now() - start));
      };
    }, [open, paused]);

    return (
      <div ref={ref} className={cn("box-border w-full max-w-sm", className)} {...props}>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              role="status"
              aria-label={label}
              className="relative overflow-hidden rounded-xl border border-border bg-card shadow-lg"
              initial={{ opacity: 0, y: 12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={springSnappy}
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              onFocus={() => setPaused(true)}
              onBlur={() => setPaused(false)}
            >
              <div className="flex items-center gap-3 px-4 py-3">
                <span className="min-w-0 flex-1 text-sm text-foreground">{message}</span>
                <button type="button" onClick={onUndo} className="appearance-none rounded-md border-0 bg-transparent px-2 py-1 text-sm font-semibold text-primary transition-transform active:scale-95 hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:active:scale-100">
                  Undo
                </button>
              </div>
              <motion.div
                aria-hidden="true"
                key={String(open)}
                className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-primary"
                initial={{ scaleX: 1 }}
                animate={{ scaleX: paused ? undefined : 0 }}
                transition={{ duration: duration / 1000, ease: "linear" }}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  },
);
CountdownUndoSnackbar.displayName = "CountdownUndoSnackbar";
