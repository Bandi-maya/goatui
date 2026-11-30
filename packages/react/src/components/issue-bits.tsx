import * as React from "react";
import { cn } from "../lib/utils";

export type IssuePriority = "urgent" | "high" | "medium" | "low" | "none";
export type IssueState = "todo" | "doing" | "review" | "done" | "blocked";

export const stateLabel: Record<IssueState, string> = { todo: "To do", doing: "In progress", review: "In review", done: "Done", blocked: "Blocked" };
export const stateTone: Record<IssueState, string> = { todo: "bg-muted-foreground/50", doing: "bg-sky-500", review: "bg-amber-400", done: "bg-emerald-500", blocked: "bg-red-500" };

/** Three rising bars. Filled count shows priority, and the word is always in the label. */
export function PriorityGlyph({ level, className }: { level: IssuePriority; className?: string }) {
  const n = { urgent: 4, high: 3, medium: 2, low: 1, none: 0 }[level];
  return (
    <span role="img" aria-label={level === "none" ? "No priority" : level + " priority"} className={cn("inline-flex h-4 items-end gap-0.5", className)}>
      {[1, 2, 3].map((i) => <span key={i} aria-hidden className={cn("w-1 rounded-full", i <= Math.min(n, 3) ? (level === "urgent" ? "bg-red-500" : "bg-foreground") : "bg-muted-foreground/30")} style={{ height: 4 + i * 4 }} />)}
      {level === "urgent" && <span aria-hidden className="ml-0.5 text-xs font-bold leading-none text-red-500">!</span>}
    </span>
  );
}

export function MiniAvatar({ name, className }: { name: string; className?: string }) {
  return <span role="img" aria-label={name} className={cn("inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-semibold text-foreground", className)}>{name.split(/\s+/).map((p) => p[0]).slice(0, 2).join("").toUpperCase()}</span>;
}
