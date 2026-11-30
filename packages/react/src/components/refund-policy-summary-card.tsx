"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface RefundTier { id: string; /** For example "Until Dec 1". */ until: string; /** For example "100% back". */ refund: string }
export interface RefundPolicySummaryCardProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect"> {
  tiers: RefundTier[];
  /** Id of the tier that applies today. */
  currentTier?: string;
  /** One line on fees, for example "Service fees are not refunded". */
  feeNote?: string;
  onViewFull?: () => void;
}

/** Refund tiers with the current one marked in text. */
export const RefundPolicySummaryCard = React.forwardRef<HTMLDivElement, RefundPolicySummaryCardProps>(({ tiers, currentTier, feeNote, onViewFull, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border grid w-full max-w-sm gap-2 rounded-xl border border-border bg-card p-4", className)} {...props}>
    <h3 className="m-0 text-sm font-semibold text-foreground">{label ?? "Refund policy"}</h3>
    <ul className="m-0 grid list-none gap-1.5 p-0">{tiers.map((t) => { const on = t.id === currentTier; return <li key={t.id} className={cn("flex items-center justify-between gap-2 rounded-lg border px-3 py-2 text-xs", on ? "border-primary bg-primary/10" : "border-border")}><span className="text-foreground">{t.until}{on && <strong className="ml-1.5 text-primary">Now</strong>}</span><span className="font-semibold tabular-nums text-foreground">{t.refund}</span></li>; })}</ul>
    {feeNote && <p className="m-0 text-xs text-muted-foreground">{feeNote}</p>}
    {onViewFull && <button type="button" onClick={onViewFull} className="w-fit appearance-none rounded border-0 bg-transparent p-0.5 text-xs font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Read the full policy</button>}
  </div>
));
RefundPolicySummaryCard.displayName = "RefundPolicySummaryCard";
