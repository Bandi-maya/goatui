"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface ProposalSummaryRowProps extends Base {
  /** Proposal text, shown as given and cut to three lines. */
  summary: string;
  /** Applicant text. */
  applicant?: string;
}

/** Proposal summary row. The summary is cut to three lines. */
export const ProposalSummaryRow = React.forwardRef<HTMLDivElement, ProposalSummaryRowProps>(({ summary, applicant, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border w-full max-w-lg rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <p className="m-0 text-xs text-muted-foreground">{label ?? "Proposal"}{applicant ? ` · ${applicant}` : ""}</p>
      <p className="m-0 mt-1 line-clamp-3 break-words text-sm text-foreground">{summary}</p>
    </div>
  );
});
ProposalSummaryRow.displayName = "ProposalSummaryRow";
