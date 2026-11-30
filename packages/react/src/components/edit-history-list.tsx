"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HistoryEntry {
  id: string;
  label: string;
  /** Shown after the label, e.g. "2 min ago". */
  detail?: string;
}

export interface EditHistoryListProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  /** Oldest first. */
  entries: readonly HistoryEntry[];
  /** The entry the document is at now. Entries after it can be redone. */
  currentId: string | null;
  onJump: (id: string) => void;
  onUndo?: () => void;
  onRedo?: () => void;
  emptyText?: string;
}

/** Undo history: newest first, the current state marked, undone steps dimmed. Pick any entry to jump to it. */
const EditHistoryList = React.forwardRef<HTMLDivElement, EditHistoryListProps>(({ entries, currentId, onJump, onUndo, onRedo, emptyText = "Nothing to undo yet.", className, ...props }, ref) => {
  const idx = entries.findIndex((e) => e.id === currentId);
  const canUndo = idx >= 0;
  const canRedo = idx < entries.length - 1;
  const btn = "min-h-8 cursor-pointer rounded-md px-2 text-xs text-muted-foreground hover:bg-muted hover:text-foreground disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
  return (
    <div ref={ref} className={cn("rounded-2xl border border-border bg-card p-2 text-card-foreground", className)} {...props}>
      <div className="flex items-center justify-between px-2 py-1">
        <h3 className="text-sm font-semibold">History</h3>
        <span className="flex gap-1">
          <button type="button" disabled={!canUndo} onClick={onUndo} className={btn}>Undo</button>
          <button type="button" disabled={!canRedo || entries.length === 0} onClick={onRedo} className={btn}>Redo</button>
        </span>
      </div>
      {entries.length === 0 ? <p className="px-2 py-4 text-center text-xs text-muted-foreground">{emptyText}</p> : (
        <ul>
          {[...entries].reverse().map((e) => {
            const i = entries.indexOf(e);
            const undone = i > idx;
            const current = e.id === currentId;
            return (
              <li key={e.id}>
                <button type="button" aria-current={current ? "true" : undefined} data-undone={undone || undefined} onClick={() => onJump(e.id)} className={cn("flex min-h-9 w-full cursor-pointer items-center justify-between gap-2 rounded-lg px-2 text-left text-sm hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", current && "bg-primary/10 font-medium", undone && "text-muted-foreground line-through")}>
                  <span className="truncate">{e.label}</span>
                  {e.detail && <span className="shrink-0 text-xs text-muted-foreground">{e.detail}</span>}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
});
EditHistoryList.displayName = "EditHistoryList";

export { EditHistoryList };
