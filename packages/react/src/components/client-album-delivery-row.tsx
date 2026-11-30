"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface ClientAlbumDeliveryRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  client?: string;
  album?: string;
  photos?: number;
  delivered?: boolean;
  deliveredOn?: string;
  onSend?: () => void;
}

/** Client album delivery row: album, client and photo count with a send action until delivered. */
export const ClientAlbumDeliveryRow = React.forwardRef<HTMLDivElement, ClientAlbumDeliveryRowProps>(function ClientAlbumDeliveryRow(
  { className, client = "Sharma family", album = "Diwali portraits", photos = 86, delivered = false, deliveredOn = "Delivered 27 Nov", onSend, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{album} · {client}</p>
        <p className="text-xs tabular-nums text-muted-foreground">{photos} photos{delivered ? ` · ${deliveredOn}` : ""}</p>
      </div>
      {delivered ? (
        <span className="shrink-0 rounded-full border border-success/40 bg-success/10 px-2 py-0.5 text-xs font-medium text-success">Delivered</span>
      ) : (
        <button type="button" onClick={onSend} className={cn("shrink-0 rounded-md border px-3 py-1 text-xs font-medium transition-colors duration-150 ease-out motion-reduce:transition-none", "border-primary bg-primary/10 text-primary", FOCUS_RING)}>Send link</button>
      )}
    </div>
  );
});
