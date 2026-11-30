"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type ButtonStatus = "idle" | "busy" | "done";

export interface StatusButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onClick"> {
  /** Controlled status. When omitted the button manages it: idle, busy while onAction runs, done for resetMs. */
  status?: ButtonStatus;
  /** 0 to 1. Fills the button while busy. */
  progress?: number;
  /** Async work. Returning a promise keeps the button busy until it settles. */
  onAction?: () => void | Promise<unknown>;
  idleLabel?: React.ReactNode;
  busyLabel?: React.ReactNode;
  doneLabel?: React.ReactNode;
  /** How long "done" stays before going back to idle. Default 1800ms. */
  resetMs?: number;
}

/** One button for save, upload, download and submit flows: idle, busy with optional progress fill, then done. */
const StatusButton = React.forwardRef<HTMLButtonElement, StatusButtonProps>(
  ({ status, progress, onAction, idleLabel = "Save", busyLabel = "Saving", doneLabel = "Saved", resetMs = 1800, className, disabled, ...props }, ref) => {
    const [inner, setInner] = React.useState<ButtonStatus>("idle");
    const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined);
    const alive = React.useRef(true);
    React.useEffect(() => {
      alive.current = true;
      return () => {
        alive.current = false;
        clearTimeout(timer.current);
      };
    }, []);
    const s = status ?? inner;
    const run = async () => {
      if (s !== "idle") return;
      if (status === undefined) setInner("busy");
      try {
        await onAction?.();
      } finally {
        if (status === undefined && alive.current) {
          setInner("done");
          timer.current = setTimeout(() => alive.current && setInner("idle"), resetMs);
        }
      }
    };
    const pct = Math.round(Math.min(1, Math.max(0, progress ?? 0)) * 100);
    return (
      <button
        ref={ref}
        type="button"
        aria-busy={s === "busy" || undefined}
        aria-disabled={s !== "idle" || undefined}
        disabled={disabled}
        onClick={run}
        className={cn(
          "relative inline-flex min-h-11 min-w-32 cursor-pointer items-center justify-center overflow-hidden rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50",
          s === "done" && "bg-success text-white",
          className
        )}
        {...props}
      >
        {progress !== undefined && s === "busy" ? (
          <span aria-hidden className="absolute inset-y-0 left-0 bg-white/25 transition-[width] duration-150" style={{ width: `${pct}%` }} />
        ) : null}
        <span className="relative flex items-center gap-2">
          {s === "busy" ? (
            <>
              {progress === undefined ? <span aria-hidden className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent" /> : null}
              {busyLabel}
              {progress !== undefined ? ` ${pct}%` : null}
            </>
          ) : s === "done" ? (
            <>
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="m3 8.5 3.2 3.2L13 4.8" />
              </svg>
              {doneLabel}
            </>
          ) : (
            idleLabel
          )}
        </span>
      </button>
    );
  }
);
StatusButton.displayName = "StatusButton";

export { StatusButton };
