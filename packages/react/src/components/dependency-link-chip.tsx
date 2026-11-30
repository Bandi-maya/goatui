"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { XSmallIcon } from "../lib/select-shared";

export interface DependencyLinkChipProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "onRemove"> {
  /** Linked ticket key, e.g. "GOAT-120". */
  ticket?: string;
  /** Linked ticket title. */
  title?: string;
  kind?: "blocked-by" | "blocks" | "relates-to";
  /** The linked ticket is done, so this link no longer blocks. */
  resolved?: boolean;
  onOpen?: (ticket: string) => void;
  onRemove?: () => void;
}

const KIND_LABEL = { "blocked-by": "Blocked by", blocks: "Blocks", "relates-to": "Relates to" } as const;

/** Dependency link chip between tickets. */
export const DependencyLinkChip = React.forwardRef<HTMLSpanElement, DependencyLinkChipProps>(function DependencyLinkChip(
  { className, ticket = "GOAT-120", title = "Auth service migration", kind = "blocked-by", resolved = false, onOpen, onRemove, ...props }, ref
) {
  return (
    <span
      ref={ref}
      className={cn(
        "inline-flex max-w-full items-center gap-1.5 rounded-full border py-1 pl-2.5 pr-1.5",
        resolved ? "border-border bg-muted/40" : kind === "blocked-by" ? "border-destructive/40 bg-destructive/5" : "border-border bg-card",
        className
      )}
      {...props}
    >
      <span className="shrink-0 text-[10px] font-medium uppercase tracking-wide text-muted-foreground">{KIND_LABEL[kind]}</span>
      {onOpen ? (
        <button type="button" onClick={() => onOpen(ticket)} className={cn("flex min-w-0 items-baseline gap-1 rounded-full", FOCUS_RING)}>
          <span className={cn("shrink-0 font-mono text-[11px]", resolved ? "text-muted-foreground" : "text-primary")}>{ticket}</span>
          <span className={cn("break-words text-xs", resolved ? "text-muted-foreground line-through" : "text-foreground")}>{title}</span>
        </button>
      ) : (
        <span className="flex min-w-0 items-baseline gap-1">
          <span className={cn("shrink-0 font-mono text-[11px]", resolved ? "text-muted-foreground" : "text-primary")}>{ticket}</span>
          <span className={cn("break-words text-xs", resolved ? "text-muted-foreground line-through" : "text-foreground")}>{title}</span>
        </span>
      )}
      {onRemove && (
        <button type="button" aria-label={`Remove link to ${ticket}`} onClick={onRemove} className={cn("flex size-4.5 shrink-0 items-center justify-center rounded-full text-muted-foreground hover:text-foreground", FOCUS_RING)}>
          <XSmallIcon size={10} />
        </button>
      )}
    </span>
  );
});
