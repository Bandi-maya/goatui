"use client";

import * as React from "react";
import { Bar, card, formatBytes, smallBtn } from "../lib/status-kit";
import { cn } from "../lib/utils";

export type UploadStatus = "queued" | "uploading" | "paused" | "failed" | "done";

export interface UploadItem {
  id: string;
  name: string;
  size: number;
  /** Bytes sent so far. */
  sent: number;
  status: UploadStatus;
}

export interface UploadQueueProps {
  items: readonly UploadItem[];
  /** Called with the new list after Pause, Resume, Retry or Remove. Your uploader reacts to the status. */
  onItemsChange?: (items: UploadItem[]) => void;
  className?: string;
}

/** Upload queue. Pause, Resume, Retry and Remove change item status and report the new list. */
function UploadQueue({ items, onItemsChange, className }: UploadQueueProps) {
  const [list, setList] = React.useState<UploadItem[]>([...items]);
  const set = (n: UploadItem[]) => { setList(n); onItemsChange?.(n); };
  const patch = (id: string, status: UploadStatus) => set(list.map((x) => (x.id === id ? { ...x, status, sent: status === "queued" && x.status === "failed" ? 0 : x.sent } : x)));
  return (
    <section aria-label="Uploads" className={cn(card, "w-full max-w-lg", className)}>
      <h3 className="text-sm font-semibold">Uploads ({list.filter((x) => x.status !== "done").length} active)</h3>
      {list.length === 0 ? <p role="status" className="py-3 text-sm text-muted-foreground">No uploads.</p> : (
        <ul className="mt-1 divide-y divide-border">
          {list.map((u) => (
            <li key={u.id} className="py-2">
              <div className="flex items-center justify-between gap-2"><span className="truncate text-sm">{u.name}</span><span className="shrink-0 text-xs text-muted-foreground tabular-nums">{formatBytes(u.sent)} / {formatBytes(u.size)} · {u.status}</span></div>
              <Bar value={u.sent} max={u.size} tone={u.status === "failed" ? "bad" : u.status === "done" ? "ok" : u.status === "paused" ? "warn" : "info"} label={`${u.name} progress`} className="mt-1" />
              <div className="flex justify-end">
                {u.status === "uploading" && <button type="button" className={smallBtn} aria-label={`Pause ${u.name}`} onClick={() => patch(u.id, "paused")}>Pause</button>}
                {u.status === "paused" && <button type="button" className={smallBtn} aria-label={`Resume ${u.name}`} onClick={() => patch(u.id, "uploading")}>Resume</button>}
                {u.status === "failed" && <button type="button" className={smallBtn} aria-label={`Retry ${u.name}`} onClick={() => patch(u.id, "queued")}>Retry</button>}
                <button type="button" className={smallBtn} aria-label={`Remove ${u.name}`} onClick={() => set(list.filter((x) => x.id !== u.id))}>Remove</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export { UploadQueue };
