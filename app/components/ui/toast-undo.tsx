"use client";

import * as React from "react";
import { clsx } from "clsx";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];

export interface ToastUndoProps extends React.HTMLAttributes<HTMLDivElement> {
  message?: string;
  actionLabel?: string;
  duration?: number; // ms the undo window stays open
  onAction?: () => void;
  onClose?: () => void;
  open?: boolean;
}

// Single slim undo pill (Gmail-style): one message, one action, and a
// countdown bar draining along the bottom edge that shows exactly how long
// the undo window lasts. Distinct from ToastStack (a card stack with status
// icons and swipe-to-dismiss) - this is the transient single-action pill.
const ToastUndo = React.forwardRef<HTMLDivElement, ToastUndoProps>(
  (
    {
      className,
      message = "Message archived",
      actionLabel = "Undo",
      duration = 6000,
      onAction,
      onClose,
      open = true,
      ...props
    },
    ref
  ) => {
    const reduceMotion = useReducedMotion();

    React.useEffect(() => {
      if (!open || duration <= 0) return;
      const t = setTimeout(() => onClose?.(), duration);
      return () => clearTimeout(t);
    }, [open, duration, onClose]);

    return (
      <AnimatePresence>
        {open && (
          <motion.div
            ref={ref}
            role="status"
            initial={reduceMotion ? false : { opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, transition: { duration: 0.12, ease: "easeIn" } }}
            transition={{ duration: 0.24, ease: EASE_OUT }}
            className={clsx(
              "relative w-fit max-w-full overflow-hidden rounded-full bg-foreground text-background",
              "shadow-[0_8px_24px_rgba(16,24,40,0.18)]",
              className
            )}
            {...(props as any)}
          >
            <div className="flex items-center gap-1 py-1 pl-4 pr-1">
              <p className="max-w-56 truncate text-[13px] font-medium sm:max-w-72">{message}</p>
              {onAction && (
                <button
                  onClick={onAction}
                  className="ml-1 min-h-[44px] shrink-0 rounded-full px-3 text-[13px] font-bold text-background/90 underline decoration-2 underline-offset-2 transition-colors hover:bg-background/10 hover:text-background"
                >
                  {actionLabel}
                </button>
              )}
              {onClose && (
                <button
                  onClick={onClose}
                  aria-label="Dismiss"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-background/70 transition-colors hover:bg-background/10 hover:text-background"
                >
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                    <path d="M18 6 6 18M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>
            {duration > 0 && (
              <motion.span
                aria-hidden
                className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-background/40"
                initial={{ scaleX: 1 }}
                animate={{ scaleX: 0 }}
                transition={{ duration: duration / 1000, ease: "linear" }}
              />
            )}
          </motion.div>
        )}
      </AnimatePresence>
    );
  }
);
ToastUndo.displayName = "ToastUndo";

export { ToastUndo };

export default function ToastUndoDemo() {
  const [open, setOpen] = React.useState(false);
  const [archived, setArchived] = React.useState(false);
  const [key, setKey] = React.useState(0);

  const archive = () => {
    setArchived(true);
    setOpen(true);
    setKey((k) => k + 1); // restart the countdown
  };

  return (
    <div className="flex w-full flex-col items-center justify-center gap-6">
      <div className="rounded-md border border-border bg-card px-4 py-3 text-sm text-foreground">
        {archived ? "Invoice #2041 (archived)" : "Invoice #2041 - unpaid"}
      </div>
      <div className="relative flex h-14 items-center">
        {open ? (
          <ToastUndo
            key={key}
            message="Invoice archived"
            onAction={() => {
              setArchived(false);
              setOpen(false);
            }}
            onClose={() => setOpen(false)}
          />
        ) : (
          <button
            onClick={archive}
            className="min-h-[44px] rounded-md bg-primary px-4 text-sm font-semibold text-primary-foreground transition-transform active:scale-95"
          >
            Archive invoice
          </button>
        )}
      </div>
    </div>
  );
}
