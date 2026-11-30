"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export type SponsorshipStage = "pitched" | "negotiating" | "signed" | "delivered" | "paid";
const STAGES: SponsorshipStage[] = ["pitched", "negotiating", "signed", "delivered", "paid"];

export interface SponsorshipDealCardProps extends Omit<LoaderBaseProps, "children" | "title"> {
  brand: string;
  campaign: string;
  fee: number;
  stage: SponsorshipStage;
  /** Deliverables text, for example "2 videos, 1 story". */
  deliverables: string;
  /** Due date text. */
  due?: string;
  currency?: string;
  locale?: string;
  onOpen?: () => void;
}

/** Sponsorship deal with fee, deliverables and a five-step stage track. */
export const SponsorshipDealCard = React.forwardRef<HTMLDivElement, SponsorshipDealCardProps>(({ brand, campaign, fee, stage, deliverables, due, currency = "USD", locale = "en-US", onOpen, className, label, ...props }, ref) => {
  const idx = STAGES.indexOf(stage);
  return (
    <article ref={ref} aria-label={label ?? `${brand}, ${campaign}`} className={cn("box-border grid w-full max-w-sm gap-3 rounded-xl border border-border bg-card p-4", className)} {...props}>
      <div className="flex items-start justify-between gap-3"><div className="grid gap-0.5"><h3 className="m-0 text-sm font-semibold text-foreground">{brand}</h3><p className="m-0 text-xs text-muted-foreground">{campaign}</p></div><span className="text-sm font-semibold tabular-nums text-foreground">{new Intl.NumberFormat(locale, { style: "currency", currency, maximumFractionDigits: 0 }).format(fee)}</span></div>
      <p className="m-0 text-xs text-foreground">{deliverables}{due ? `, due ${due}` : ""}</p>
      <ol className="m-0 flex list-none gap-1 p-0" aria-label="Deal stage">
        {STAGES.map((s, i) => <li key={s} aria-current={i === idx ? "step" : undefined} className={cn("h-1.5 flex-1 rounded-full", i <= idx ? "bg-primary" : "bg-muted")}><span className="sr-only">{s}{i === idx ? ", current" : ""}</span></li>)}
      </ol>
      <div className="flex items-center justify-between"><span className="text-xs font-semibold capitalize text-foreground">{stage}</span>{onOpen && <button type="button" onClick={onOpen} className="h-7 appearance-none rounded-md border border-border bg-transparent px-2 text-xs font-medium text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Open deal</button>}</div>
    </article>
  );
});
SponsorshipDealCard.displayName = "SponsorshipDealCard";
