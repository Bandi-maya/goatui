"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { OvX } from "./overlays-shared";

export interface ActionToastProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  title?: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
  /** Auto-dismiss time in ms; 0 disables the progress countdown. */
  duration?: number;
  onExpire?: () => void;
  className?: string;
}

const ActionToast = React.forwardRef<HTMLDivElement, ActionToastProps>(
  (
    {
      open,
      defaultOpen = true,
      onOpenChange,
      title = "Item deleted",
      description = "The item was moved to trash.",
      actionLabel = "Undo",
      onAction,
      duration = 6000,
      onExpire,
      className,
    },
    ref,
  ) => {
    const [inner, setInner] = React.useState(defaultOpen);
    const isOpen = open ?? inner;
    const [progress, setProgress] = React.useState(100);

    const setOpen = (v: boolean) => {
      if (open === undefined) setInner(v);
      onOpenChange?.(v);
    };

    React.useEffect(() => {
      if (!isOpen || duration <= 0 || typeof window === "undefined") return;
      setProgress(100);
      const started = Date.now();
      const tick = window.setInterval(() => {
        const left = Math.max(0, 100 - ((Date.now() - started) / duration) * 100);
        setProgress(left);
        if (left <= 0) {
          window.clearInterval(tick);
          onExpire?.();
          setOpen(false);
        }
      }, 100);
      return () => window.clearInterval(tick);
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isOpen, duration]);

    if (!isOpen) return null;

    return (
      <div
        ref={ref}
        role="status"
        aria-live="polite"
        className={cn(
          "w-80 overflow-hidden rounded-lg border border-border bg-popover text-popover-foreground shadow-xl",
          className,
        )}
      >
        <div className="flex items-start gap-3 p-3">
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold">{title}</p>
            {description ? <p className="mt-0.5 text-xs text-muted-foreground">{description}</p> : null}
          </div>
          {actionLabel ? (
            <button
              type="button"
              onClick={() => { onAction?.(); setOpen(false); }}
              className="shrink-0 rounded-md bg-primary px-2.5 py-1 text-xs font-medium text-primary-foreground hover:opacity-90"
            >
              {actionLabel}
            </button>
          ) : null}
          <button
            type="button"
            aria-label="Dismiss"
            onClick={() => setOpen(false)}
            className="shrink-0 rounded-md p-1 text-muted-foreground hover:bg-accent hover:text-foreground"
          >
            <OvX width={14} height={14} />
          </button>
        </div>
        {duration > 0 ? (
          <div
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(progress)}
            aria-label="Time remaining"
            className="h-1 bg-muted"
          >
            <div className="h-full bg-primary transition-[width] duration-100" style={{ width: `${progress}%` }} />
          </div>
        ) : null}
      </div>
    );
  },
);
ActionToast.displayName = "ActionToast";
export { ActionToast };
