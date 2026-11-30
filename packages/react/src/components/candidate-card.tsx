"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type HireStage = "applied" | "screen" | "interview" | "offer" | "hired" | "rejected";
export const HIRE_STAGE_LABEL: Record<HireStage, string> = { applied: "Applied", screen: "Phone screen", interview: "Interview", offer: "Offer", hired: "Hired", rejected: "Rejected" };
const chip: Record<HireStage, string> = { applied: "bg-muted text-foreground", screen: "bg-muted text-foreground", interview: "bg-primary text-primary-foreground", offer: "bg-warning text-background", hired: "bg-success text-background", rejected: "bg-destructive text-destructive-foreground" };

export interface CandidateCardProps {
  name: string;
  role: string;
  stage: HireStage;
  source?: string;
  /** Days in the current stage. */
  daysInStage?: number;
  selected?: boolean;
  onSelect?: () => void;
  className?: string;
}

/** Candidate in a pipeline. The stage chip carries the stage name in words; the card is a button when onSelect is given. */
function CandidateCard({ name, role, stage, source, daysInStage, selected, onSelect, className }: CandidateCardProps) {
  const initials = name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]!.toUpperCase()).join("");
  const body = (
    <>
      <span aria-hidden className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-muted text-sm font-semibold text-foreground">{initials}</span>
      <span className="min-w-0 flex-1"><span className="block truncate text-sm font-medium text-foreground">{name}</span><span className="block truncate text-xs text-muted-foreground">{role}{source ? `, via ${source}` : ""}{daysInStage !== undefined ? `, ${daysInStage} day${daysInStage === 1 ? "" : "s"} in stage` : ""}</span></span>
      <span className={cn("rounded-full px-2 py-0.5 text-xs font-medium", chip[stage])}>{HIRE_STAGE_LABEL[stage]}</span>
    </>
  );
  const cls = cn("flex w-full items-center gap-3 rounded-2xl border bg-card p-3 text-left text-card-foreground", selected ? "border-primary" : "border-border", className);
  return onSelect
    ? <button type="button" aria-pressed={selected} onClick={onSelect} className={cn(cls, "min-h-11 transition-[transform,background-color] hover:bg-muted active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none")}>{body}</button>
    : <div className={cls}>{body}</div>;
}

export { CandidateCard };
