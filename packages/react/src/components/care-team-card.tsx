"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CareTeamCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  "aria-label": string;
  name: string;
  /** e.g. "Cardiologist". */
  role: string;
  clinic?: string;
  /** "Available today" style status line. */
  status?: string;
  messageLabel?: string;
  onMessage?: () => void;
}

/** Care team member card: initials avatar, role, clinic and a message action. */
const CareTeamCard = React.forwardRef<HTMLElement, CareTeamCardProps>(
  ({ className, "aria-label": ariaLabel, name, role, clinic, status, messageLabel = "Message", onMessage, ...props }, ref) => {
    const initials = name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0]!.toUpperCase())
      .join("");
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
        <div className="mx-auto max-w-xs px-4 py-8 sm:px-6">
          <div className="rounded-2xl border border-border bg-card p-5 text-center">
            <span aria-hidden className="mx-auto inline-flex size-14 items-center justify-center rounded-full bg-primary/10 text-base font-semibold text-primary">
              {initials}
            </span>
            <p className="mt-3 truncate text-sm font-semibold text-foreground">{name}</p>
            <p className="truncate text-xs text-muted-foreground">{role}</p>
            {clinic && <p className="truncate text-xs text-muted-foreground">{clinic}</p>}
            {status && (
              <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-success/10 px-2.5 py-0.5 text-xs font-medium text-success">
                <span aria-hidden className="size-1.5 rounded-full bg-success" />
                {status}
              </p>
            )}
            <button
              type="button"
              onClick={onMessage}
              className="mt-3 inline-flex min-h-11 w-full items-center justify-center rounded-xl border border-border text-sm font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {messageLabel}
            </button>
          </div>
        </div>
      </section>
    );
  }
);
CareTeamCard.displayName = "CareTeamCard";

export { CareTeamCard };
