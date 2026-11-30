"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Lost-pet alert card with photo, last-seen place and a contact CTA. */
export interface LostPetAlertCardProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onContact"> {
  petName?: string;
  description?: string;
  lastSeen?: string;
  lastSeenWhen?: string;
  onContact?: () => void;
  onShare?: () => void;
}

export const LostPetAlertCard = React.forwardRef<HTMLDivElement, LostPetAlertCardProps>(
  function LostPetAlertCard(
    {
      className,
      petName = "Milo",
      description = "Golden retriever, red collar, very friendly.",
      lastSeen = "KBR Park gate 2",
      lastSeenWhen = "2 hours ago",
      onContact,
      onShare,
      ...props
    },
    ref
  ) {
    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-destructive/40 bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="rounded-full bg-destructive/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.06em] text-destructive">
            Lost pet
          </span>
          <span className="text-[11px] text-muted-foreground">{lastSeenWhen}</span>
        </div>
        <div className="mt-3 flex gap-3">
          <div
            aria-hidden="true"
            className="h-16 w-16 shrink-0 rounded-md bg-gradient-to-br from-warning/40 to-primary/30"
          />
          <div className="min-w-0">
            <p className="text-sm font-semibold text-foreground">{petName}</p>
            <p className="mt-0.5 line-clamp-2 text-xs text-muted-foreground">{description}</p>
            <p className="mt-1 text-xs text-foreground">
              Last seen: <span className="font-medium">{lastSeen}</span>
            </p>
          </div>
        </div>
        <div className="mt-3 flex gap-2">
          <button
            type="button"
            onClick={onContact}
            className="flex-1 rounded-md border border-destructive bg-destructive px-3 py-2 text-xs font-medium text-destructive-foreground"
          >
            I have seen {petName}
          </button>
          <button
            type="button"
            onClick={onShare}
            className="rounded-md border border-border bg-transparent px-3 py-2 text-xs font-medium text-foreground"
          >
            Share alert
          </button>
        </div>
      </div>
    );
  }
);

export default LostPetAlertCard;
