"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Doorbell ring event with answer / decline actions. */
export interface IntercomDoorbellCardProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onAnswer" | "onDecline"> {
  visitorLabel?: string;
  atLabel?: string;
  onAnswer?: () => void;
  onDecline?: () => void;
}

export const IntercomDoorbellCard = React.forwardRef<HTMLDivElement, IntercomDoorbellCardProps>(
  function IntercomDoorbellCard(
    {
      className,
      visitorLabel = "Delivery - one package",
      atLabel = "just now",
      onAnswer,
      onDecline,
      ...props
    },
    ref
  ) {
    const [state, setState] = React.useState<"ringing" | "answered" | "declined">("ringing");

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-gradient-to-br from-border to-primary/20 text-lg"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 text-foreground">
              <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
              <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
            </svg>
            {state === "ringing" && (
              <span className="absolute -right-1 -top-1 h-2.5 w-2.5 animate-pulse rounded-full bg-destructive" />
            )}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-foreground">
              {state === "ringing" ? "Doorbell ringing" : state === "answered" ? "On the intercom" : "Ring declined"}
            </p>
            <p className="truncate text-xs text-muted-foreground">
              {visitorLabel} · {atLabel}
            </p>
          </div>
        </div>
        {state === "ringing" && (
          <div className="mt-3 flex gap-2">
            <button
              type="button"
              onClick={() => {
                setState("answered");
                onAnswer?.();
              }}
              className="flex-1 rounded-md border border-primary bg-primary px-3 py-2 text-xs font-medium text-primary-foreground"
            >
              Answer
            </button>
            <button
              type="button"
              onClick={() => {
                setState("declined");
                onDecline?.();
              }}
              className="flex-1 rounded-md border border-border bg-transparent px-3 py-2 text-xs font-medium text-foreground"
            >
              Decline
            </button>
          </div>
        )}
      </div>
    );
  }
);

export default IntercomDoorbellCard;
