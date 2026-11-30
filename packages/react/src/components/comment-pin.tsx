"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useOutsidePress } from "../lib/use-dismiss";

export interface PinComment { id: string; author: string; text: string }
export interface CommentPinProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  comments: PinComment[];
  resolved?: boolean;
  /** Called with the reply text. */
  onReply?: (text: string) => void;
  onResolvedChange?: (resolved: boolean) => void;
}

/** A comment pin on a board. The round pin shows the count, opens a small thread with a reply box and a Resolve toggle, and closes with Escape or a press outside. */
const CommentPin = React.forwardRef<HTMLDivElement, CommentPinProps>(({ comments, resolved, onReply, onResolvedChange, className, ...props }, ref) => {
  const [open, setOpen] = React.useState(false);
  const [draft, setDraft] = React.useState("");
  const root = React.useRef<HTMLDivElement>(null);
  const pin = React.useRef<HTMLButtonElement>(null);
  const id = React.useId();
  const close = React.useCallback(() => setOpen(false), []);
  useOutsidePress(root, open, close);
  return (
    <div ref={(n) => { root.current = n; if (typeof ref === "function") ref(n); else if (ref) ref.current = n; }} className={cn("relative inline-block", className)} onKeyDown={(e) => { if (e.key === "Escape" && open) { close(); pin.current?.focus(); } }} {...props}>
      <button ref={pin} type="button" aria-expanded={open} aria-controls={id} aria-label={comments.length + (comments.length === 1 ? " comment" : " comments") + (resolved ? ", resolved" : "")} onClick={() => setOpen(!open)} className={cn("inline-flex h-11 w-11 items-center justify-center rounded-full rounded-bl-md text-sm font-semibold tabular-nums shadow transition-transform duration-100 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", resolved ? "bg-muted text-muted-foreground" : "bg-primary text-primary-foreground")}>{comments.length}</button>
      {open && (
        <div id={id} role="dialog" aria-label="Comment thread" className="absolute left-0 top-full z-10 mt-2 w-72 max-w-[calc(100vw-2rem)] rounded-2xl border border-border bg-card p-3 shadow-lg">
          <ul className="m-0 flex max-h-48 list-none flex-col gap-2 overflow-auto p-0">{comments.map((c) => <li key={c.id} className="text-sm"><span className="font-semibold text-foreground">{c.author}</span><span className="block text-muted-foreground">{c.text}</span></li>)}</ul>
          <form noValidate onSubmit={(e) => { e.preventDefault(); if (!draft.trim()) return; onReply?.(draft.trim()); setDraft(""); }} className="mt-3 flex gap-2">
            <input aria-label="Reply" value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Reply" className="h-11 min-w-0 flex-1 rounded-full border border-border bg-background px-4 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
            <button type="submit" disabled={!draft.trim()} className="inline-flex h-11 items-center rounded-full bg-primary px-4 text-sm font-medium text-primary-foreground transition-transform duration-100 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50">Send</button>
          </form>
          <button type="button" aria-pressed={!!resolved} onClick={() => onResolvedChange?.(!resolved)} className="mt-2 inline-flex h-11 w-full items-center justify-center rounded-full border border-border text-sm font-medium text-foreground transition-transform duration-100 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{resolved ? "Reopen" : "Resolve"}</button>
        </div>
      )}
    </div>
  );
});
CommentPin.displayName = "CommentPin";
export { CommentPin };
