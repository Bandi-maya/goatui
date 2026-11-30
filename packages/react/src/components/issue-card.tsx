"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { AssigneeStack, type Assignee } from "./assignee-stack";
import type { Priority } from "./priority-chips";

export interface IssueCardProps extends React.HTMLAttributes<HTMLElement> {
  /** Issue key such as "GOAT-142". */
  issueKey: string;
  title: string;
  priority?: Priority;
  labels?: { name: string; color: string }[];
  assignees?: Assignee[];
  /** Story points. */
  points?: number;
  /** Called when the card is pressed. When set, the whole card is a button. */
  onOpen?: () => void;
}

const bars: Record<Priority, number> = { urgent: 4, high: 3, medium: 2, low: 1 };

/** A compact issue card: key, title, priority meter, label dots, assignee stack and points. */
const IssueCard = React.forwardRef<HTMLElement, IssueCardProps>(({ issueKey, title, priority, labels = [], assignees = [], points, onOpen, className, ...props }, ref) => {
  const body = (
    <>
      <span className="flex items-center justify-between gap-2"><span className="font-mono text-xs text-muted-foreground">{issueKey}</span>
        {priority && <span aria-label={"Priority " + priority} className="flex items-end gap-0.5">{[1, 2, 3, 4].map((n) => <i key={n} className={cn("w-0.5 rounded-full bg-foreground", n > bars[priority] && "opacity-20")} style={{ height: 4 + n * 3 }} />)}</span>}</span>
      <span className="mt-1 block text-sm font-medium leading-5 text-foreground">{title}</span>
      {labels.length > 0 && <span className="mt-2 flex flex-wrap gap-x-3 gap-y-1">{labels.map((l) => <span key={l.name} className="inline-flex items-center gap-1.5 text-xs text-muted-foreground"><i aria-hidden className="h-2 w-2 rounded-full" style={{ background: l.color }} />{l.name}</span>)}</span>}
      <span className="mt-3 flex items-center justify-between"><AssigneeStack people={assignees} />{points !== undefined && <span className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium tabular-nums text-foreground">{points} pt</span>}</span>
    </>
  );
  const cls = cn("block w-72 max-w-full rounded-2xl border border-border bg-card p-3 text-left", className);
  return onOpen
    ? <button ref={ref as React.Ref<HTMLButtonElement>} type="button" onClick={onOpen} className={cn(cls, "transition-[background-color,transform] duration-100 active:scale-[0.98] [@media(hover:hover)]:hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring")} {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}>{body}</button>
    : <article ref={ref as React.Ref<HTMLElement>} className={cls} {...props}>{body}</article>;
});
IssueCard.displayName = "IssueCard";

export { IssueCard };
