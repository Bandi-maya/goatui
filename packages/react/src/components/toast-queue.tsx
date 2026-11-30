"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface QueueToast {
  id: string | number;
  title: string;
  body?: string;
}

export interface ToastQueueProps {
  /** Live toasts, newest last. */
  toasts: QueueToast[];
  /** Called when a toast times out or is dismissed. */
  onDismiss?: (id: QueueToast["id"]) => void;
  /** Auto-dismiss delay in ms; 0 keeps toasts until dismissed. */
  duration?: number;
  position?: "top-right" | "top-left" | "bottom-right" | "bottom-left";
  className?: string;
}

const POSITION = {
  "top-right": "top-4 right-4 items-end",
  "top-left": "top-4 left-4 items-start",
  "bottom-right": "bottom-4 right-4 items-end",
  "bottom-left": "bottom-4 left-4 items-start",
} as const;

/** A sliding stack of toasts with timed or manual dismissal. */
const ToastQueue = ({ toasts, onDismiss, duration = 4000, position = "bottom-right", className }: ToastQueueProps) => {
  const reduce = useReducedMotion();
  const timers = React.useRef<Map<QueueToast["id"], ReturnType<typeof setTimeout>>>(new Map());

  React.useEffect(() => {
    if (duration <= 0) return;
    const live = new Set(toasts.map((t) => t.id));
    toasts.forEach((t) => {
      if (!timers.current.has(t.id)) {
        timers.current.set(
          t.id,
          setTimeout(() => {
            timers.current.delete(t.id);
            onDismiss?.(t.id);
          }, duration)
        );
      }
    });
    timers.current.forEach((timer, id) => {
      if (!live.has(id)) {
        clearTimeout(timer);
        timers.current.delete(id);
      }
    });
  }, [toasts, duration, onDismiss]);

  React.useEffect(
    () => () => {
      timers.current.forEach(clearTimeout);
      timers.current.clear();
    },
    []
  );

  const fromLeft = position.endsWith("left");
  return (
    <div aria-live="polite" className={cn("pointer-events-none fixed z-50 flex flex-col gap-2", POSITION[position], className)}>
      <AnimatePresence initial={false}>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            role="status"
            layout={!reduce}
            className="pointer-events-auto flex w-72 items-start gap-3 rounded-lg border border-border bg-popover p-3.5 shadow-lg"
            initial={reduce ? { opacity: 0 } : { opacity: 0, x: fromLeft ? -40 : 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, x: fromLeft ? -30 : 30 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
          >
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-popover-foreground">{t.title}</p>
              {t.body ? <p className="mt-0.5 text-xs text-muted-foreground">{t.body}</p> : null}
            </div>
            {onDismiss ? (
              <button
                type="button"
                aria-label={`Dismiss ${t.title}`}
                className="rounded p-0.5 text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                onClick={() => onDismiss(t.id)}
              >
                <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              </button>
            ) : null}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
ToastQueue.displayName = "ToastQueue";

export { ToastQueue };
