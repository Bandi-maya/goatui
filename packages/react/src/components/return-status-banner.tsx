"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export type ReturnStage = "requested" | "label-ready" | "in-transit" | "received" | "refunded" | "rejected";

export interface ReturnStatusBannerProps extends Omit<LoaderBaseProps, "children"> {
  stage: ReturnStage;
  /** Extra detail line, for example a reason for rejection. */
  detail?: string;
  onAction?: () => void;
}

const COPY: Record<ReturnStage, { title: string; tone: string; action?: string }> = {
  requested: { title: "Return requested", tone: "bg-muted" },
  "label-ready": { title: "Your return label is ready", tone: "bg-muted", action: "View label" },
  "in-transit": { title: "Your return is on its way", tone: "bg-muted", action: "Track package" },
  received: { title: "We received your return", tone: "bg-warning/15" },
  refunded: { title: "Refund sent", tone: "bg-success/15", action: "View refund" },
  rejected: { title: "Return could not be accepted", tone: "bg-destructive/10", action: "Contact support" },
};

/** Banner for the current return stage with a stage-specific action. */
export const ReturnStatusBanner = React.forwardRef<HTMLDivElement, ReturnStatusBannerProps>(({ stage, detail, onAction, className, label, ...props }, ref) => {
  const c = COPY[stage];
  return (
    <div ref={ref} role={stage === "rejected" ? "alert" : "status"} aria-label={label} className={cn("box-border flex w-full items-center gap-3 rounded-lg border border-border px-3 py-2.5", c.tone, className)} {...props}>
      <div className="grid min-w-0 flex-1 gap-0.5"><span className="text-sm font-semibold text-foreground">{c.title}</span>{detail && <span className="text-xs text-muted-foreground">{detail}</span>}</div>
      {c.action && onAction && <button type="button" onClick={onAction} className="h-8 appearance-none rounded-md border border-border bg-transparent px-3 text-xs font-medium text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring shrink-0">{c.action}</button>}
    </div>
  );
});
ReturnStatusBanner.displayName = "ReturnStatusBanner";
