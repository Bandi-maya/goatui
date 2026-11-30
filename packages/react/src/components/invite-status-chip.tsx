"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type InviteStatus = "draft" | "sent" | "opened" | "replied";

export interface InviteStatusChipProps extends React.HTMLAttributes<HTMLSpanElement> {
  status: InviteStatus;
}

const T: Record<InviteStatus, string> = { draft: "Draft", sent: "Sent", opened: "Opened", replied: "Replied" };
const P: Record<InviteStatus, string> = { draft: "M4 15.5l1-4L13.5 3l3 3-8.5 8.5zM12 4.5l3 3", sent: "M3 10l14-6-5 13-2.5-5.5z", opened: "M2 10s3-5.5 8-5.5S18 10 18 10s-3 5.5-8 5.5S2 10 2 10zM10 12.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z", replied: "M4 10.5l4 4 8-9" };

/** An invitation status chip with an icon and a word: Draft (dashed), Sent (plain), Opened (plain, heavier border) or Replied (solid). Four states that differ in shape and wording, not colour. */
const InviteStatusChip = React.forwardRef<HTMLSpanElement, InviteStatusChipProps>(({ status, className, ...props }, ref) => (
  <span ref={ref} className={cn("inline-flex min-h-8 items-center gap-1.5 rounded-md border-2 px-2.5 text-sm font-semibold", status === "draft" && "border-dashed border-foreground text-foreground", status === "sent" && "border-border bg-muted text-foreground", status === "opened" && "border-foreground text-foreground", status === "replied" && "border-foreground bg-foreground text-background", className)} {...props}>
    <svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={P[status]} /></svg>
    {T[status]}
  </span>
));
InviteStatusChip.displayName = "InviteStatusChip";

export { InviteStatusChip };
