"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type VisitQueueStatus = "waiting" | "in-exam" | "ready";

export interface PetVisitQueueRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  position?: number;
  petName?: string;
  species?: string;
  owner?: string;
  reason?: string;
  waitedMinutes?: number;
  status?: VisitQueueStatus;
}

const STATUS_META: Record<VisitQueueStatus, { label: string; tone: string }> = {
  waiting: { label: "Waiting", tone: "bg-muted text-muted-foreground" },
  "in-exam": { label: "In exam", tone: "bg-primary/10 text-primary" },
  ready: { label: "Ready for pickup", tone: "bg-success/10 text-success" },
};

/** Pet visit queue row: clinic lobby position with species, reason and status. */
export const PetVisitQueueRow = React.forwardRef<HTMLDivElement, PetVisitQueueRowProps>(function PetVisitQueueRow(
  {
    className,
    position = 2,
    petName = "Miso",
    species = "Cat",
    owner = "Aditi Rao",
    reason = "Limping since yesterday",
    waitedMinutes = 14,
    status = "waiting",
    ...props
  },
  ref
) {
  const meta = STATUS_META[status];
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-muted text-sm font-bold tabular-nums text-foreground" aria-label={`Position ${position}`}>
        {position}
      </span>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">
          {petName} <span className="font-normal text-muted-foreground">· {species} · {owner}</span>
        </p>
        <p className="break-words text-xs text-muted-foreground">
          {reason} · waited <span className="font-medium tabular-nums text-foreground">{waitedMinutes} min</span>
        </p>
      </div>
      <span className={cn("shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium", meta.tone)}>{meta.label}</span>
    </div>
  );
});
