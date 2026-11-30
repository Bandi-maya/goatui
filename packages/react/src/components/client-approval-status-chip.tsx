"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface ClientApprovalStatusChipProps extends Base {
  status: "pending" | "approved" | "changes";
}

/** Client approval status chip. Says Awaiting approval, Approved or Changes requested. */
export const ClientApprovalStatusChip = React.forwardRef<HTMLSpanElement, ClientApprovalStatusChipProps>(({ status, className, label, ...props }, ref) => {
  const text = { pending: "Awaiting approval", approved: "Approved", changes: "Changes requested" } as const;
  return (
    <span ref={ref} className={cn("inline-flex h-6 items-center rounded-full px-2 text-xs font-semibold text-foreground", status === "approved" ? "bg-success/15" : status === "changes" ? "bg-warning/20" : "bg-muted", className)} {...props}>{label ?? text[status]}</span>
  );
});
ClientApprovalStatusChip.displayName = "ClientApprovalStatusChip";
