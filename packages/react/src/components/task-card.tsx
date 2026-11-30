"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { InitialsAvatar } from "../lib/select-shared";

export type TaskLabelTone = "primary" | "success" | "warning" | "destructive";

export interface TaskLabel {
  text: string;
  tone?: TaskLabelTone;
}

export interface TaskCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onClick"> {
  title?: string;
  /** Ticket key, e.g. "GOAT-128". */
  ticket?: string;
  labels?: TaskLabel[];
  assignee?: string;
  /** Preformatted due date, e.g. "Fri 5". */
  dueDate?: string;
  /** Due date is past. */
  overdue?: boolean;
  onClick?: () => void;
}

const TONE: Record<TaskLabelTone, string> = {
  primary: "bg-primary/10 text-primary",
  success: "bg-success/10 text-success",
  warning: "bg-warning/10 text-warning",
  destructive: "bg-destructive/10 text-destructive",
};

/** Kanban task card with labels, assignee and due date. */
export const TaskCard = React.forwardRef<HTMLDivElement, TaskCardProps>(function TaskCard(
  { className, title = "Migrate kanban blocks", ticket = "GOAT-128", labels = [{ text: "frontend", tone: "primary" }], assignee = "Bandi Maya", dueDate = "Fri 5", overdue, onClick, ...props }, ref
) {
  const inner = (
    <>
      <span className="flex items-center justify-between gap-2">
        <span className="font-mono text-[11px] text-muted-foreground">{ticket}</span>
        {dueDate && (
          <span className={cn("text-[11px] tabular-nums", overdue ? "font-medium text-destructive" : "text-muted-foreground")}>{dueDate}</span>
        )}
      </span>
      <span className="mt-1 block text-sm font-medium text-foreground">{title}</span>
      {(labels.length > 0 || assignee) && (
        <span className="mt-2.5 flex items-center gap-1.5">
          {labels.map((l) => (
            <span key={l.text} className={cn("rounded-full px-2 py-0.5 text-[10px] font-medium", TONE[l.tone ?? "primary"])}>
              {l.text}
            </span>
          ))}
          {assignee && (
            <span className="ml-auto" title={assignee}>
              <InitialsAvatar name={assignee} size={20} />
            </span>
          )}
        </span>
      )}
    </>
  );
  const cls = cn("block w-full rounded-lg border border-border bg-card p-3 text-left shadow-sm", className);
  if (onClick) {
    return (
      <button ref={ref as React.Ref<HTMLButtonElement>} type="button" onClick={onClick} className={cn(cls, "hover:bg-muted/40", FOCUS_RING)} {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}>
        {inner}
      </button>
    );
  }
  return (
    <div ref={ref} className={cls} {...props}>
      {inner}
    </div>
  );
});
