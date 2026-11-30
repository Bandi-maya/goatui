"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { stateTone, stateLabel, type IssueState } from "./issue-bits";

export type Relation = "blocks" | "blocked-by" | "relates-to";
export interface RelatedIssue { id: string; issueKey: string; summary: string; relation: Relation; state: IssueState }
export interface RelatedIssuesListProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  issues: RelatedIssue[];
  onOpenIssue?: (issueKey: string) => void;
  /** Called with the link id when Remove is pressed. */
  onUnlink?: (id: string) => void;
}

const groups: { id: Relation; label: string }[] = [{ id: "blocked-by", label: "Blocked by" }, { id: "blocks", label: "Blocks" }, { id: "relates-to", label: "Relates to" }];

/** Linked issues grouped by relation. Empty groups hide, a done blocker is struck through, and each link has an Unlink button that asks for no confirmation but can be wired to an undo. */
const RelatedIssuesList = React.forwardRef<HTMLElement, RelatedIssuesListProps>(({ issues, onOpenIssue, onUnlink, className, ...props }, ref) => (
  <section ref={ref} aria-label="Linked issues" className={cn("w-[34rem] max-w-full rounded-2xl border border-border bg-card p-3", className)} {...props}>
    {issues.length === 0 && <p className="m-0 px-2 py-2 text-sm text-muted-foreground">No linked issues.</p>}
    {groups.map((g) => {
      const list = issues.filter((i) => i.relation === g.id);
      if (!list.length) return null;
      return (
        <div key={g.id} className="mt-2 first:mt-0">
          <h4 className="m-0 px-2 text-xs font-medium text-muted-foreground">{g.label} ({list.length})</h4>
          <ul className="m-0 list-none p-0">
            {list.map((i) => (
              <li key={i.id} className="flex items-center gap-1">
                <button type="button" onClick={() => onOpenIssue?.(i.issueKey)} className="flex min-h-11 min-w-0 flex-1 items-center gap-2 rounded-full px-2 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [@media(hover:hover)]:hover:bg-muted">
                  <span aria-hidden className={cn("h-2.5 w-2.5 shrink-0 rounded-full", stateTone[i.state])} /><span className="sr-only">{stateLabel[i.state]}</span>
                  <span className="shrink-0 text-xs tabular-nums text-muted-foreground">{i.issueKey}</span>
                  <span className={cn("min-w-0 truncate text-sm text-foreground", g.id === "blocked-by" && i.state === "done" && "line-through opacity-60")}>{i.summary}</span>
                </button>
                <button type="button" aria-label={"Unlink " + i.issueKey} onClick={() => onUnlink?.(i.id)} className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [@media(hover:hover)]:hover:bg-muted"><svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden><path d="M2.500 2.500l7 7M9.500 2.500l-7 7" /></svg></button>
              </li>
            ))}
          </ul>
        </div>
      );
    })}
  </section>
));
RelatedIssuesList.displayName = "RelatedIssuesList";
export { RelatedIssuesList };
