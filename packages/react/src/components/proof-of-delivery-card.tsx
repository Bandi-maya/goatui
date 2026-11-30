"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ProofOfDeliveryCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  photoUrl?: string;
  /** Who accepted the delivery. */
  receivedBy?: string;
  relation?: string;
  /** Preformatted, e.g. "29 Nov, 14:32". */
  deliveredAt?: string;
  location?: string;
  note?: string;
  photoLabel?: string;
}

/** Proof of delivery: photo slot, recipient, time and location of the drop. */
export const ProofOfDeliveryCard = React.forwardRef<HTMLDivElement, ProofOfDeliveryCardProps>(function ProofOfDeliveryCard(
  { className, photoUrl, receivedBy, relation, deliveredAt, location, note, photoLabel = "Delivery photo", ...props }, ref
) {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-xl border border-border bg-card p-5 text-card-foreground", className)} {...props}>
      <div className="flex items-center gap-2">
        <span aria-hidden className="grid size-8 place-items-center rounded-full bg-success/15 text-success">
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" className="size-4"><path d="M2.5 8.5l3.5 3.5 7.5-8" /></svg>
        </span>
        <h3 className="text-base font-semibold text-foreground">Delivered</h3>
      </div>
      <div className="mt-3 aspect-video w-full overflow-hidden rounded-lg border border-border bg-muted">
        {photoUrl ? (
          <img alt={photoLabel} src={photoUrl} className="size-full object-cover" />
        ) : (
          <div className="grid size-full place-items-center text-xs text-muted-foreground">No photo provided</div>
        )}
      </div>
      <dl className="mt-3 space-y-1.5 text-sm">
        {receivedBy && (
          <div className="flex justify-between gap-4">
            <dt className="text-muted-foreground">Received by</dt>
            <dd className="text-right font-medium text-foreground">{receivedBy}{relation && <span className="text-muted-foreground"> ({relation})</span>}</dd>
          </div>
        )}
        {deliveredAt && <div className="flex justify-between gap-4"><dt className="text-muted-foreground">Time</dt><dd className="tabular-nums font-medium text-foreground">{deliveredAt}</dd></div>}
        {location && <div className="flex justify-between gap-4"><dt className="text-muted-foreground">Location</dt><dd className="text-right font-medium text-foreground">{location}</dd></div>}
      </dl>
      {note && <p className="mt-3 rounded-lg bg-muted p-3 text-xs text-muted-foreground">{note}</p>}
    </div>
  );
});
