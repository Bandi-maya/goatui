"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { BellIcon, CheckIcon, XIcon } from "../lib/icons";

/** Big SOS button: press to arm, short countdown, cancel window before the care circle is alerted. */
export interface PanicButtonCardProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onTrigger"> {
  personName?: string;
  contactsCount?: number;
  countdownSeconds?: number;
  onTrigger?: () => void;
}

export const PanicButtonCard = React.forwardRef<HTMLDivElement, PanicButtonCardProps>(
  function PanicButtonCard(
    {
      className,
      personName = "Nana",
      contactsCount = 4,
      countdownSeconds = 5,
      onTrigger,
      ...props
    },
    ref
  ) {
    const [phase, setPhase] = React.useState<"idle" | "counting" | "sent">("idle");
    const [secondsLeft, setSecondsLeft] = React.useState(countdownSeconds);

    React.useEffect(() => {
      if (phase !== "counting") return;
      if (secondsLeft <= 0) {
        setPhase("sent");
        onTrigger?.();
        return;
      }
      const t = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
      return () => clearTimeout(t);
    }, [phase, secondsLeft, onTrigger]);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border bg-card p-3 sm:p-5 text-center shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          phase === "sent" ? "border-success/50" : "border-destructive/40",
          className
        )}
        {...props}
      >
        <p className="text-xs uppercase tracking-wide text-muted-foreground">
          Emergency alert for {personName}
        </p>
        {phase === "idle" ? (
          <button
            type="button"
            onClick={() => {
              setSecondsLeft(countdownSeconds);
              setPhase("counting");
            }}
            className="mx-auto mt-3 flex h-20 w-20 items-center justify-center rounded-full bg-destructive text-lg font-bold text-destructive-foreground shadow-[0_8px_24px_-8px_rgba(16,24,40,0.4)] transition-transform active:scale-95"
          >
            SOS
          </button>
        ) : null}
        {phase === "counting" ? (
          <div className="mt-3">
            <p
              role="timer"
              aria-live="assertive"
              className="text-2xl font-bold tabular-nums text-destructive"
            >
              {secondsLeft}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Alerting {contactsCount} care circle members
            </p>
            <button
              type="button"
              onClick={() => setPhase("idle")}
              className="mx-auto mt-2 inline-flex items-center gap-1.5 rounded-md border border-border px-3 py-1.5 text-xs font-medium text-foreground"
            >
              <XIcon className="h-3 w-3" /> Cancel, false alarm
            </button>
          </div>
        ) : null}
        {phase === "sent" ? (
          <div className="mt-3">
            <p className="inline-flex items-center gap-1.5 text-sm font-medium text-success">
              <CheckIcon className="h-4 w-4" /> Alert sent to {contactsCount} people
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              <BellIcon className="mr-1 inline h-3 w-3" />
              They got your location and a call request.
            </p>
            <button
              type="button"
              onClick={() => setPhase("idle")}
              className="mt-2 rounded-md border border-border px-3 py-1.5 text-xs font-medium text-foreground"
            >
              Reset
            </button>
          </div>
        ) : null}
      </div>
    );
  }
);

export default PanicButtonCard;
