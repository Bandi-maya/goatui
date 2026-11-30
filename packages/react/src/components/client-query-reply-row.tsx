"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface ClientQueryReplyRowProps extends Base {
  /** The accountant's question. */
  question: string;
  /** True once the client replied. */
  answered: boolean;
  /** The client's reply text. */
  reply?: string;
  onReply?: () => void;
}

/** Client query reply row. Says Answered or Waiting for client. */
export const ClientQueryReplyRow = React.forwardRef<HTMLDivElement, ClientQueryReplyRowProps>(({ question, answered, reply, onReply, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border w-full max-w-lg rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="flex items-center gap-3">
        <p className="m-0 w-0 min-w-0 flex-1 break-words text-sm font-semibold text-foreground">{label ?? question}</p>
        <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground", answered ? "bg-success/15" : "bg-warning/20")}>{answered ? "Answered" : "Waiting for client"}</span>
      </div>
      {answered && reply && <p className="m-0 mt-0.5 break-words text-sm text-muted-foreground">{reply}</p>}
      {onReply && !answered && <button type="button" onClick={onReply} aria-label={`Send reminder about: ${question}`} className="h-8 shrink-0 appearance-none rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring mt-2">Send reminder</button>}
    </div>
  );
});
ClientQueryReplyRow.displayName = "ClientQueryReplyRow";
