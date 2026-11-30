"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export type TransferStatus = "none" | "pending" | "accepted" | "declined";
export interface TicketTransferRowProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect"> {
  /** Friend name. */
  name: string;
  /** Email or handle. */
  contact?: string;
  status?: TransferStatus;
  onTransfer?: () => void;
  onCancel?: () => void;
  avatarSrc?: string;
}

const STATUS: Record<TransferStatus, string> = { none: "", pending: "Waiting for them to accept", accepted: "Accepted", declined: "Declined" };

/** Row to send a ticket to a friend, with the transfer state in words. */
export const TicketTransferRow = React.forwardRef<HTMLDivElement, TicketTransferRowProps>(({ name, contact, status = "none", onTransfer, onCancel, avatarSrc, className, label, ...props }, ref) => {
  const btn = "box-border h-8 shrink-0 appearance-none rounded-lg px-3 text-xs font-semibold transition-transform active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-md items-center gap-3 rounded-xl border border-border bg-card p-3", className)} {...props}>
      <div className="grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-full bg-muted text-sm font-bold text-foreground">{avatarSrc ? <img src={avatarSrc} alt="" className="h-full w-full object-cover" /> : <span aria-hidden>{name.slice(0, 1).toUpperCase()}</span>}</div>
      <div className="w-0 min-w-0 flex-1 overflow-hidden"><p className="m-0 truncate text-sm font-semibold text-foreground">{name}</p>{contact && <p className="m-0 truncate text-xs text-muted-foreground">{contact}</p>}{status !== "none" && <p role="status" className={cn("m-0 text-xs font-medium", status === "accepted" ? "text-success" : status === "declined" ? "text-destructive" : "text-muted-foreground")}>{STATUS[status]}</p>}</div>
      {status === "pending" && onCancel ? <button type="button" onClick={onCancel} aria-label={label ?? `Cancel transfer to ${name}`} className={cn(btn, "border border-border bg-transparent text-foreground hover:bg-muted")}>Cancel</button> : (status === "none" || status === "declined") && onTransfer ? <button type="button" onClick={onTransfer} aria-label={label ?? `Send ticket to ${name}`} className={cn(btn, "border-0 bg-primary text-primary-foreground")}>Send</button> : null}
    </div>
  );
});
TicketTransferRow.displayName = "TicketTransferRow";
