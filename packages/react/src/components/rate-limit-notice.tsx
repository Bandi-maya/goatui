"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { StClock } from "./states-shared";

export interface RateLimitNoticeProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Seconds until the limit resets. */
  retryAfter?: number;
  title?: string;
  description?: string;
  onReset?: () => void;
  retryLabel?: string;
}

const RateLimitNotice = React.forwardRef<HTMLDivElement, RateLimitNoticeProps>(
  (
    {
      retryAfter = 60,
      title = "Rate limit reached",
      description = "Too many requests. Wait for the cooldown before trying again.",
      onReset,
      retryLabel = "Try again",
      className,
      ...props
    },
    ref,
  ) => {
    const [left, setLeft] = React.useState(Math.max(0, retryAfter));

    React.useEffect(() => {
      setLeft(Math.max(0, retryAfter));
    }, [retryAfter]);

    React.useEffect(() => {
      if (left <= 0 || typeof window === "undefined") return;
      const t = window.setInterval(() => {
        setLeft((s) => {
          if (s <= 1) {
            window.clearInterval(t);
            return 0;
          }
          return s - 1;
        });
      }, 1000);
      return () => window.clearInterval(t);
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [left <= 0]);

    React.useEffect(() => {
      if (left === 0) onReset?.();
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [left === 0]);

    const pct = retryAfter > 0 ? Math.round(((retryAfter - left) / retryAfter) * 100) : 100;

    return (
      <div
        ref={ref}
        role="alert"
        className={cn("flex items-start gap-3 rounded-lg border border-border bg-card p-4", className)}
        {...props}
      >
        <span className="mt-0.5 shrink-0 text-muted-foreground"><StClock /></span>
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="text-sm font-semibold text-foreground">{title}</h3>
            <span className="font-mono text-xs text-muted-foreground" data-testid="rate-limit-countdown">
              {left > 0 ? `${left}s` : "ready"}
            </span>
          </div>
          <p className="mt-0.5 text-xs text-muted-foreground">{description}</p>
          <div
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={pct}
            aria-label="Cooldown"
            className="mt-2 h-1 overflow-hidden rounded-full bg-muted"
          >
            <div className="h-full bg-primary transition-[width] duration-1000" style={{ width: `${pct}%` }} />
          </div>
          {onReset ? (
            <button
              type="button"
              disabled={left > 0}
              onClick={onReset}
              className="mt-2.5 rounded-md border border-border px-2.5 py-1 text-xs font-medium text-foreground hover:bg-accent disabled:cursor-not-allowed disabled:opacity-40"
            >
              {retryLabel}
            </button>
          ) : null}
        </div>
      </div>
    );
  },
);
RateLimitNotice.displayName = "RateLimitNotice";
export { RateLimitNotice };
