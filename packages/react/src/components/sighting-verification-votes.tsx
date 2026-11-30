"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface SightingVerificationVotesProps extends Base {
  agree: number;
  disagree: number;
  /** The user's vote. */
  vote?: "agree" | "disagree";
  onVote: (vote: "agree" | "disagree") => void;
}

/** Community ID votes on a sighting. Counts are written out and the picked vote is a pressed button. */
export const SightingVerificationVotes = React.forwardRef<HTMLDivElement, SightingVerificationVotesProps>(({ agree, disagree, vote, onVote, className, label, ...props }, ref) => {
  const b = (v: "agree" | "disagree", text: string, n: number) => <button type="button" aria-pressed={vote === v} onClick={() => onVote(v)} className={cn("inline-flex h-8 appearance-none items-center gap-1.5 rounded-full border px-3 text-xs font-semibold transition-transform active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", vote === v ? "border-primary bg-primary/10 text-foreground" : "border-border bg-card text-foreground hover:bg-muted")}>{text}<span className="tabular-nums text-muted-foreground">{n}</span></button>;
  return (
    <div ref={ref} role="group" aria-label={label ?? "Identification votes"} className={cn("box-border flex w-full max-w-md flex-wrap items-center gap-2 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <span className="min-w-[6rem] flex-1 text-sm font-semibold text-foreground">{label ?? "Do you agree?"}</span>
      {b("agree", "Agree", agree)}{b("disagree", "Disagree", disagree)}
    </div>
  );
});
SightingVerificationVotes.displayName = "SightingVerificationVotes";
