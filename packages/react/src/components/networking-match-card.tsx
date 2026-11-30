"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface NetworkingMatchCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  "aria-label": string;
  name: string;
  role?: string;
  company?: string;
  /** Avatar slot. */
  avatar?: React.ReactNode;
  /** Why you matched; rendered as chips. */
  shared?: string[];
  /** Match strength, 0-100. */
  matchScore?: number;
  connectLabel?: string;
  skipLabel?: string;
  onConnect?: () => void;
  onSkip?: () => void;
}

/** Networking suggestion: who they are, what you share, connect or skip. */
const NetworkingMatchCard = React.forwardRef<HTMLElement, NetworkingMatchCardProps>(
  ({ className, "aria-label": ariaLabel, name, role, company, avatar, shared = [], matchScore, connectLabel = "Connect", skipLabel = "Skip", onConnect, onSkip, ...props }, ref) => (
    <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
      <div className="mx-auto max-w-sm px-4 py-8 sm:px-6">
        <div className="rounded-2xl border border-border bg-card p-5">
          <div className="flex items-start gap-3">
            <span className="inline-flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-muted text-sm font-semibold text-muted-foreground">
              {avatar ?? name.split(" ").map((w) => w[0]).slice(0, 2).join("")}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-foreground sm:text-base">{name}</p>
              {(role || company) && <p className="text-xs text-muted-foreground">{[role, company].filter(Boolean).join(" · ")}</p>}
            </div>
            {matchScore !== undefined && (
              <span className="shrink-0 rounded-full bg-primary/10 px-2 py-1 text-xs font-semibold tabular-nums text-primary">{matchScore}%</span>
            )}
          </div>
          {shared.length > 0 && (
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {shared.map((s) => (
                <li key={s} className="rounded-full border border-border px-2.5 py-1 text-xs text-muted-foreground">{s}</li>
              ))}
            </ul>
          )}
          <div className="mt-4 flex gap-2">
            <button
              type="button"
              onClick={onConnect}
              className="inline-flex min-h-11 flex-1 items-center justify-center rounded-xl bg-primary px-4 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {connectLabel}
            </button>
            <button
              type="button"
              onClick={onSkip}
              className="inline-flex min-h-11 items-center justify-center rounded-xl px-4 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {skipLabel}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
);
NetworkingMatchCard.displayName = "NetworkingMatchCard";

export { NetworkingMatchCard };
