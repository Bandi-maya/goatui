"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CannedReply { id: string; name: string; text: string }
export interface CannedReplyPickerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  replies: CannedReply[];
  /** Called with the reply to insert. */
  onInsert?: (reply: CannedReply) => void;
}

/** A search box over saved replies. Type to filter by name or text, move with the arrow keys and press Enter to insert. */
const CannedReplyPicker = React.forwardRef<HTMLDivElement, CannedReplyPickerProps>(({ replies, onInsert, className, ...props }, ref) => {
  const [q, setQ] = React.useState("");
  const [i, setI] = React.useState(0);
  const id = React.useId();
  const hits = replies.filter((r) => (r.name + " " + r.text).toLowerCase().includes(q.trim().toLowerCase()));
  const at = Math.min(i, Math.max(hits.length - 1, 0));
  const key = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setI(Math.min(at + 1, hits.length - 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setI(Math.max(at - 1, 0)); }
    else if (e.key === "Enter" && hits[at]) { e.preventDefault(); onInsert?.(hits[at]); }
  };
  return (
    <div ref={ref} className={cn("w-[26rem] max-w-full rounded-2xl border border-border bg-card p-2", className)} {...props}>
      <input role="combobox" aria-expanded aria-controls={id} aria-activedescendant={hits[at] ? id + hits[at].id : undefined} aria-label="Search saved replies" value={q} onChange={(e) => { setQ(e.target.value); setI(0); }} onKeyDown={key} placeholder="Search saved replies" className="h-11 w-full min-w-0 rounded-full border border-border bg-background px-4 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
      <ul id={id} role="listbox" aria-label="Saved replies" className="m-0 mt-2 flex max-h-64 list-none flex-col gap-1 overflow-auto p-0">
        {hits.map((r, n) => (
          <li key={r.id} id={id + r.id} role="option" aria-selected={n === at} onClick={() => onInsert?.(r)} onPointerEnter={() => setI(n)} className={cn("cursor-pointer rounded-2xl px-3 py-2 transition-colors", n === at ? "bg-muted" : "")}>
            <span className="block text-sm font-medium text-foreground">{r.name}</span><span className="block truncate text-xs text-muted-foreground">{r.text}</span>
          </li>
        ))}
        {!hits.length && <li role="presentation" className="px-3 py-3 text-sm text-muted-foreground">No saved replies match.</li>}
      </ul>
    </div>
  );
});
CannedReplyPicker.displayName = "CannedReplyPicker";
export { CannedReplyPicker };
