"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface IdeaBacklogCardProps extends Omit<LoaderBaseProps, "children" | "title"> {
  title: string;
  /** Format tag, for example "Video". */
  format: string;
  notes?: string;
  votes: number;
  voted?: boolean;
  onVote?: () => void;
  onPromote?: () => void;
}

/** Content idea with a vote toggle and a Start draft action. */
export const IdeaBacklogCard = React.forwardRef<HTMLDivElement, IdeaBacklogCardProps>(({ title, format, notes, votes, voted, onVote, onPromote, className, label, ...props }, ref) => (
  <article ref={ref} aria-label={label ?? title} className={cn("box-border flex w-full max-w-sm gap-3 rounded-xl border border-border bg-card p-3", className)} {...props}>
    <button type="button" aria-pressed={!!voted} aria-label={`Vote for ${title}, ${votes} votes`} onClick={onVote} className={cn("box-border grid h-12 w-10 shrink-0 appearance-none place-content-center rounded-lg border bg-transparent p-0 text-xs font-semibold tabular-nums transition-transform active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:active:scale-100", voted ? "border-primary bg-primary/10 text-primary" : "border-border text-foreground hover:bg-muted")}><span aria-hidden="true">▲</span><span>{votes}</span></button>
    <div className="grid min-w-0 flex-1 gap-1"><div className="flex items-center gap-2"><h3 className="m-0 truncate text-sm font-semibold text-foreground">{title}</h3><span className="shrink-0 rounded-full bg-muted px-2 py-0.5 text-[11px] text-muted-foreground">{format}</span></div>{notes && <p className="m-0 line-clamp-2 text-xs text-muted-foreground">{notes}</p>}{onPromote && <button type="button" onClick={onPromote} className="justify-self-start appearance-none rounded-md border-0 bg-transparent p-0 text-xs font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Start draft</button>}</div>
  </article>
));
IdeaBacklogCard.displayName = "IdeaBacklogCard";
