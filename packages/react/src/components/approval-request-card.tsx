"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon, XIcon } from "../lib/icons";

export interface ApprovalRequest {
  id: string;
  title: string;
  requester: string;
  context: string;
  due?: string;
}

export interface ApprovalRequestCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSubmit"> {
  request?: ApprovalRequest;
  onApprove?: (id: ApprovalRequest["id"], comment: string) => void;
  onReject?: (id: ApprovalRequest["id"], comment: string) => void;
}

const DEFAULT_REQUEST: ApprovalRequest = {
  id: "ap-1",
  title: "Publish pricing page v2",
  requester: "Asha Rao",
  context: "New annual toggle and INR pricing. Legal copy unchanged since the last sign-off.",
  due: "Friday",
};

const ApprovalRequestCard = React.forwardRef<HTMLDivElement, ApprovalRequestCardProps>(
  ({ className, request = DEFAULT_REQUEST, onApprove, onReject, ...props }, ref) => {
    const [comment, setComment] = React.useState("");
    const [decided, setDecided] = React.useState<"approved" | "rejected" | null>(null);
    if (decided) {
      return (
        <div
          ref={ref}
          className={cn(
            "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-5",
            "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
            className
          )}
          {...props}
        >
          <p className="font-serif text-lg text-foreground">
            {decided === "approved" ? "Approved" : "Changes requested"}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            {request.requester} was notified about {request.title}.
          </p>
        </div>
      );
    }
    return (
      <div
        ref={ref}
        className={cn(
          "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-5",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="text-[11px] uppercase tracking-wide text-muted-foreground">Approval requested</p>
            <h3 className="mt-0.5 font-serif text-lg leading-tight text-foreground">{request.title}</h3>
          </div>
          {request.due ? (
            <span className="shrink-0 rounded-full bg-warning/10 px-2 py-0.5 text-[11px] font-medium text-warning">
              Due {request.due}
            </span>
          ) : null}
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          <span className="font-medium text-foreground">{request.requester}</span> - {request.context}
        </p>
        <label className="mt-3 block border-t border-dashed border-border pt-3">
          <span className="block text-[11px] font-medium text-muted-foreground">Comment (optional)</span>
          <textarea
            aria-label="Approval comment"
            rows={2}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Add a note for the requester"
            className="mt-1 w-full resize-none rounded-md border border-border bg-background px-2 py-1.5 text-xs text-foreground placeholder:text-muted-foreground"
          />
        </label>
        <div className="mt-2.5 flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setDecided("approved");
              onApprove?.(request.id, comment);
            }}
            className="inline-flex items-center gap-1 rounded-md bg-success px-2.5 py-1.5 text-xs font-medium text-success-foreground transition-colors hover:bg-success/90"
          >
            <CheckIcon className="h-3.5 w-3.5" aria-hidden />
            Approve
          </button>
          <button
            type="button"
            onClick={() => {
              setDecided("rejected");
              onReject?.(request.id, comment);
            }}
            className="inline-flex items-center gap-1 rounded-md border border-border px-2.5 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
          >
            <XIcon className="h-3.5 w-3.5" aria-hidden />
            Request changes
          </button>
        </div>
      </div>
    );
  }
);
ApprovalRequestCard.displayName = "ApprovalRequestCard";

export { ApprovalRequestCard };
