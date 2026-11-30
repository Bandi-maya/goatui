"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { AuClock } from "./auth-extras-shared";

export interface SessionTimeoutWarningProps {
  /** Seconds left before the session ends. */
  secondsLeft?: number;
  onStaySignedIn?: () => void;
  onSignOut?: () => void;
  className?: string;
}

/* Dialog body only - mount inside any dialog container. */
const SessionTimeoutWarning = React.forwardRef<HTMLDivElement, SessionTimeoutWarningProps>(
  ({ secondsLeft = 60, onStaySignedIn, onSignOut, className }, ref) => {
    const [left, setLeft] = React.useState(secondsLeft);

    React.useEffect(() => {
      setLeft(secondsLeft);
    }, [secondsLeft]);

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
      if (left === 0) onSignOut?.();
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [left === 0]);

    return (
      <div ref={ref} className={cn("flex flex-col gap-3", className)}>
        <div className="flex items-start gap-3">
          <span className="mt-0.5 shrink-0 text-muted-foreground"><AuClock width={20} height={20} /></span>
          <div>
            <h3 className="text-sm font-semibold text-foreground">Session expiring</h3>
            <p className="mt-1 text-xs text-muted-foreground">
              For your security, you will be signed out in{" "}
              <span className="font-mono font-semibold text-foreground" data-testid="session-countdown">{left}s</span>.
            </p>
          </div>
        </div>
        <div className="flex justify-end gap-2">
          {onSignOut ? (
            <button type="button" onClick={onSignOut} className="rounded-md border border-border px-3 py-1.5 text-xs text-foreground hover:bg-accent">
              Sign out now
            </button>
          ) : null}
          {onStaySignedIn ? (
            <button
              type="button"
              onClick={onStaySignedIn}
              className="rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground hover:opacity-90"
            >
              Stay signed in
            </button>
          ) : null}
        </div>
      </div>
    );
  },
);
SessionTimeoutWarning.displayName = "SessionTimeoutWarning";
export { SessionTimeoutWarning };
