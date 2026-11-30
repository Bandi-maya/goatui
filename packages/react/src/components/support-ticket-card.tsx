"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ArrowRightIcon } from "../lib/icons";

export type TicketStatus = "open" | "pending" | "resolved";
export type TicketPriority = "low" | "medium" | "high" | "urgent";

export interface SupportTicket {
  id: string;
  subject: string;
  preview: string;
  status: TicketStatus;
  priority: TicketPriority;
  assignee: string;
  updated: string;
}

export interface SupportTicketCardProps extends React.HTMLAttributes<HTMLDivElement> {
  ticket?: SupportTicket;
  onOpen?: (id: SupportTicket["id"]) => void;
}

const DEFAULT_TICKET: SupportTicket = {
  id: "4821",
  subject: "Invoice total looks wrong",
  preview: "The GST line seems to be counted twice on the November invoice...",
  status: "open",
  priority: "high",
  assignee: "Maya",
  updated: "12m ago",
};

const STATUS_TONE: Record<TicketStatus, string> = {
  open: "bg-primary/10 text-primary",
  pending: "bg-warning/10 text-warning",
  resolved: "bg-success/10 text-success",
};

const PRIORITY_TONE: Record<TicketPriority, string> = {
  low: "bg-muted text-muted-foreground",
  medium: "bg-muted text-muted-foreground",
  high: "bg-warning/10 text-warning",
  urgent: "bg-destructive/10 text-destructive",
};

const SupportTicketCard = React.forwardRef<HTMLDivElement, SupportTicketCardProps>(
  ({ className, ticket = DEFAULT_TICKET, onOpen, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-5",
        "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
        className
      )}
      {...props}
    >
      <div className="flex items-center gap-2">
        <span className="font-mono text-xs text-muted-foreground">#{ticket.id}</span>
        <span className={cn("rounded px-1.5 py-0.5 text-xs capitalize", STATUS_TONE[ticket.status])}>{ticket.status}</span>
        <span className={cn("rounded px-1.5 py-0.5 text-xs capitalize", PRIORITY_TONE[ticket.priority])}>
          {ticket.priority}
        </span>
        <span className="ml-auto text-[11px] tabular-nums text-muted-foreground">{ticket.updated}</span>
      </div>
      <h3 className="mt-2 font-serif text-lg text-foreground">{ticket.subject}</h3>
      <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-muted-foreground">{ticket.preview}</p>
      <div className="mt-3 flex items-center justify-between gap-2 border-t border-dashed border-border pt-3">
        <span className="text-xs text-muted-foreground">
          Assigned to <span className="font-medium text-foreground">{ticket.assignee}</span>
        </span>
        <button
          type="button"
          onClick={() => onOpen?.(ticket.id)}
          className="flex min-h-11 items-center gap-1 rounded px-2 text-sm text-foreground transition-colors duration-150 hover:bg-muted"
        >
          Open ticket
          <ArrowRightIcon className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  )
);
SupportTicketCard.displayName = "SupportTicketCard";

export { SupportTicketCard };
