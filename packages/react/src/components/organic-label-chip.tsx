"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type OrganicStatus = "certified" | "transitioning" | "conventional";

export interface OrganicLabelChipProps extends React.HTMLAttributes<HTMLSpanElement> {
  status: OrganicStatus;
}

const T: Record<OrganicStatus, string> = { certified: "Certified organic", transitioning: "Moving to organic", conventional: "Not organic" };
const P: Record<OrganicStatus, string> = { certified: "M4 16C4 8 9 4 16 4c0 8-4 12-12 12zM4 16l7-7", transitioning: "M4 16C4 8 9 4 16 4c0 8-4 12-12 12zM4 16l7-7", conventional: "M5 5l10 10M15 5L5 15" };

/** An organic label chip with a leaf mark and the words Certified organic, Moving to organic or Not organic. Certified is solid, moving is dashed and not organic is plain with a cross, so the status never rests on colour. */
const OrganicLabelChip = React.forwardRef<HTMLSpanElement, OrganicLabelChipProps>(({ status, className, ...props }, ref) => (
  <span ref={ref} className={cn("inline-flex min-h-8 items-center gap-1.5 rounded-md border-2 px-2.5 text-sm font-semibold", status === "certified" ? "border-foreground bg-foreground text-background" : status === "transitioning" ? "border-dashed border-foreground text-foreground" : "border-border bg-muted text-foreground", className)} {...props}>
    <svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={P[status]} /></svg>
    {T[status]}
  </span>
));
OrganicLabelChip.displayName = "OrganicLabelChip";

export { OrganicLabelChip };
