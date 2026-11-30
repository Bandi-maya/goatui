"use client";

import * as React from "react";
import { card, smallBtn } from "../lib/status-kit";
import { cn } from "../lib/utils";

export interface QueuedAction {
  id: string;
  label: string;
  queuedAt: string;
}

export interface OfflineQueueListProps {
  items: readonly QueuedAction[];
  /** Called with the remaining ids after a discard. */
  onItemsChange?: (items: QueuedAction[]) => void;
  /** Called with the queue when Send now is pressed. Items stay until you update them. */
  onFlush?: (items: QueuedAction[]) => void;
  className?: string;
}

/** Actions waiting for a connection. Each can be discarded; Send now hands the whole queue to your handler. */
function OfflineQueueList({ items, onItemsChange, onFlush, className }: OfflineQueueListProps) {
  const [list, setList] = React.useState<QueuedAction[]>([...items]);
  const drop = (id: string) => { const n = list.filter((x) => x.id !== id); setList(n); onItemsChange?.(n); };
  return (
    <section aria-label="Offline queue" className={cn(card, "w-full max-w-md", className)}>
      <header className="flex items-center justify-between"><h3 className="text-sm font-semibold">Waiting to send ({list.length})</h3><button type="button" className={smallBtn} disabled={list.length === 0} onClick={() => onFlush?.(list)}>Send now</button></header>
      {list.length === 0 ? <p role="status" className="py-3 text-sm text-muted-foreground">Nothing is waiting.</p> : (
        <ul className="mt-1 divide-y divide-border">
          {list.map((a) => <li key={a.id} className="flex items-center justify-between gap-2 py-1"><span className="min-w-0"><span className="block truncate text-sm">{a.label}</span><span className="text-xs text-muted-foreground">{a.queuedAt}</span></span><button type="button" aria-label={`Discard ${a.label}`} className={smallBtn} onClick={() => drop(a.id)}>Discard</button></li>)}
        </ul>
      )}
    </section>
  );
}

export { OfflineQueueList };
