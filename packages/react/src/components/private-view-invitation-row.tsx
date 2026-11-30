"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface PrivateViewInvitationRowProps extends Base {
  /** Event name. */
  event: string;
  /** Date and time text. */
  when: string;
  reply: "invited" | "accepted" | "declined";
}

/** Private view invitation row. Says Invited, Accepted or Declined. */
export const PrivateViewInvitationRow = React.forwardRef<HTMLDivElement, PrivateViewInvitationRowProps>(({ event, when, reply, className, label, ...props }, ref) => {
  const names = { invited: "Invited", accepted: "Accepted", declined: "Declined" } as const;
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? event}</p>
        <p className="m-0 break-words text-xs tabular-nums text-muted-foreground">{when}</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground tabular-nums", reply === "accepted" ? "bg-success/15" : reply === "invited" ? "bg-primary/10" : "bg-muted")}>{names[reply]}</span>
    </div>
  );
});
PrivateViewInvitationRow.displayName = "PrivateViewInvitationRow";
