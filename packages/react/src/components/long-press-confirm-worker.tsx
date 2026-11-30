"use client";
import * as React from "react";
import { cn } from "../lib/utils";

export interface LongPressConfirmPropsWorker extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onClick"> {
  /** Hold time in ms. */
  duration?: number;
  onConfirm: () => void;
  /** Label while idle. */
  children: React.ReactNode;
}

/** Hold-to-confirm button. Enter or Space held for the duration confirms too. A plain click never confirms. */
const LongPressConfirmWorker = React.forwardRef<HTMLButtonElement, LongPressConfirmPropsWorker>(
  ({ duration = 800, onConfirm, disabled, className, children, onPointerDown, onPointerUp, onPointerLeave, onKeyDown, onKeyUp, ...props }, ref) => {
    const [holding, setHolding] = React.useState(false);
    const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null);
    const start = () => {
      if (disabled || timer.current) return;
      setHolding(true);
      timer.current = setTimeout(() => {
        timer.current = null;
        setHolding(false);
        onConfirm();
      }, duration);
    };
    const cancel = () => {
      if (timer.current) clearTimeout(timer.current);
      timer.current = null;
      setHolding(false);
    };
    React.useEffect(() => cancel, []);
    return (
      <button
        ref={ref}
        type="button"
        disabled={disabled}
        data-holding={holding}
        className={cn(
          "relative inline-flex h-10 items-center justify-center overflow-hidden rounded-md border border-input bg-background px-4 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50",
          className
        )}
        onPointerDown={(e) => { onPointerDown?.(e); start(); }}
        onPointerUp={(e) => { onPointerUp?.(e); cancel(); }}
        onPointerLeave={(e) => { onPointerLeave?.(e); cancel(); }}
        onKeyDown={(e) => { onKeyDown?.(e); if ((e.key === "Enter" || e.key === " ") && !e.repeat) start(); }}
        onKeyUp={(e) => { onKeyUp?.(e); if (e.key === "Enter" || e.key === " ") cancel(); }}
        {...props}
      >
        <span
          aria-hidden
          data-fill
          className="absolute inset-y-0 left-0 bg-primary/20 ease-linear"
          style={{ width: holding ? "100%" : "0%", transition: holding ? `width ${duration}ms linear` : "width 150ms ease-out" }}
        />
        <span className="relative">{children}</span>
      </button>
    );
  }
);
LongPressConfirmWorker.displayName = "LongPressConfirmWorker";
export { LongPressConfirmWorker };
