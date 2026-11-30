"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface SnackRunVoteRowProps extends Base {
  option: string;
  votes: number;
  voted?: boolean;
  onVote: () => void;
}

/** Vote for what to order or bring. The vote is a pressed button and the count is written out. */
export const SnackRunVoteRow = React.forwardRef<HTMLButtonElement, SnackRunVoteRowProps>(({ option, votes, voted, onVote, className, label, ...props }, ref) => (
  <button ref={ref} type="button" aria-pressed={!!voted} onClick={onVote} className={cn("box-border flex w-full max-w-lg appearance-none items-center gap-3 rounded-xl border px-3 py-2.5 text-left transition-transform active:scale-[0.99] motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", voted ? "border-primary bg-primary/10" : "border-border bg-card hover:bg-muted", className)} {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}>
    <span className="w-0 min-w-0 flex-1 truncate text-sm font-semibold text-foreground">{label ?? option}</span>
    <span className="shrink-0 text-xs tabular-nums text-muted-foreground">{votes} {votes === 1 ? "vote" : "votes"}</span>
    <span className="shrink-0 text-[11px] font-semibold text-foreground">{voted ? "Voted" : "Vote"}</span>
  </button>
));
SnackRunVoteRow.displayName = "SnackRunVoteRow";
