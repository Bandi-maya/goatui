"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useCountdown } from "../hooks/use-countdown";

export interface ResendTimerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onError"> {
  /** Wait before resend is allowed, seconds. Default 30. */
  seconds?: number;
  /** Called on resend. May be async; the timer restarts after it resolves, and not if it throws. */
  onResend: () => void | Promise<void>;
  /** Stop offering resend after this many sends. Counts the first send as 0. */
  maxResends?: number;
  /** Start the wait on mount (the first code was just sent). Default true. */
  autoStart?: boolean;
  label?: string;
  /** Text before the time. Default "Resend in". */
  waitLabel?: string;
  limitMessage?: string;
}

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

/** "Resend code" button that waits out a countdown first, as for a one-time code. The ticking text is not announced; one message says when resend is ready. */
export const ResendTimer = React.forwardRef<HTMLDivElement, ResendTimerProps>(({ seconds = 30, onResend, maxResends, autoStart = true, label = "Resend code", waitLabel = "Resend in", limitMessage = "No more resends. Try again later.", className, ...props }, ref) => {
  const { remaining, start, reset } = useCountdown(seconds, { autoStart });
  const [sending, setSending] = React.useState(false);
  const [sent, setSent] = React.useState(0);
  const [error, setError] = React.useState(false);
  const ready = remaining === 0 && !sending;
  const limited = maxResends !== undefined && sent >= maxResends;
  const run = async () => {
    setSending(true);
    setError(false);
    try {
      await onResend();
      setSent((n) => n + 1);
      reset();
      start();
    } catch {
      setError(true);
    } finally {
      setSending(false);
    }
  };
  return (
    <div ref={ref} className={cn("flex flex-wrap items-center gap-3 text-sm", className)} {...props}>
      {limited ? (
        <p className="text-muted-foreground">{limitMessage}</p>
      ) : (
        <>
          <button type="button" disabled={!ready} onClick={run} className="inline-flex min-h-11 items-center font-medium text-primary underline-offset-4 hover:underline disabled:cursor-not-allowed disabled:text-muted-foreground disabled:no-underline">
            {sending ? "Sending..." : label}
          </button>
          {remaining > 0 && <span className="tabular-nums text-muted-foreground" aria-hidden="true">{waitLabel} {fmt(remaining)}</span>}
        </>
      )}
      <span className="sr-only" role="status">{error ? "Could not resend. Try again." : ready && !limited ? "You can resend the code now." : ""}</span>
      {error && <span aria-hidden="true" className="text-destructive">Could not resend.</span>}
    </div>
  );
});
ResendTimer.displayName = "ResendTimer";
