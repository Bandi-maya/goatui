"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { PriorityGlyph, MiniAvatar, stateTone, stateLabel, type IssuePriority, type IssueState } from "./issue-bits";

export interface IssueListRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect" | "title"> {
  issueKey: string;
  summary: string;
  priority?: IssuePriority;
  state?: IssueState;
  assignee?: string;
  labels?: string[];
  /** Selected rows are fully rounded and filled. */
  selected?: boolean;
  onOpenIssue?: (issueKey: string) => void;
  /** Called with true or false when the check box changes. Leave out to hide the box. */
  onSelectedChange?: (selected: boolean) => void;
}

/** A dense issue row for a list: optional check box, priority bars, key, summary, state dot, label count and assignee. The summary truncates and the labels hide under 640px. */
const IssueListRow = React.forwardRef<HTMLDivElement, IssueListRowProps>(({ issueKey, summary, priority = "none", state = "todo", assignee, labels = [], selected, onOpenIssue, onSelectedChange, className, ...props }, ref) => (
  <div ref={ref} className={cn("flex w-[40rem] max-w-full items-center gap-1 rounded-full pl-2 pr-3", selected ? "bg-primary/10" : "[@media(hover:hover)]:hover:bg-muted/60", className)} {...props}>
    {onSelectedChange && <button type="button" role="checkbox" aria-checked={!!selected} aria-label={"Select " + issueKey} onClick={() => onSelectedChange(!selected)} className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><span aria-hidden className={cn("inline-flex h-5 w-5 items-center justify-center rounded-full border", selected ? "border-transparent bg-primary text-primary-foreground" : "border-border")}>{selected && <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="m2.500 6.500 2.500 2.500 4.500-5" /></svg>}</span></button>}
    <button type="button" onClick={() => onOpenIssue?.(issueKey)} className="flex min-h-11 min-w-0 flex-1 items-center gap-3 rounded-full px-1 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
      <PriorityGlyph level={priority} />
      <span className="shrink-0 text-xs tabular-nums text-muted-foreground">{issueKey}</span>
      <span aria-hidden className={cn("h-2.5 w-2.5 shrink-0 rounded-full", stateTone[state])} /><span className="sr-only">{stateLabel[state]}</span>
      <span className="min-w-0 flex-1 truncate text-sm text-foreground">{summary}</span>
      {labels.length > 0 && <span className="hidden shrink-0 rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground sm:inline">{labels[0]}{labels.length > 1 ? " +" + (labels.length - 1) : ""}</span>}
    </button>
    {assignee ? <MiniAvatar name={assignee} /> : <span role="img" aria-label="Unassigned" className="inline-flex h-7 w-7 shrink-0 rounded-full border border-dashed border-muted-foreground/50" />}
  </div>
));
IssueListRow.displayName = "IssueListRow";
export { IssueListRow };
