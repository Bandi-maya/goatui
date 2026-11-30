"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ThreadComment {
  id: string;
  author: string;
  body: string;
  /** Display text such as "2h ago". */
  time?: string;
  replies?: readonly ThreadComment[];
}

export interface DiscussionThreadProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  comments: readonly ThreadComment[];
  /** Called with the parent id and trimmed text. The caller adds the reply to `comments`. */
  onReply?: (parentId: string, text: string) => void;
  /** Replies deeper than this render flat under their ancestor. */
  maxDepth?: number;
  replyLabel?: string;
}

const ring = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

function initials(name: string) {
  return name.split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p[0]!.toUpperCase()).join("");
}

function Node({ c, depth, maxDepth, onReply, replyLabel }: { c: ThreadComment; depth: number; maxDepth: number; onReply?: DiscussionThreadProps["onReply"]; replyLabel: string }) {
  const [open, setOpen] = React.useState(false);
  const [text, setText] = React.useState("");
  const [folded, setFolded] = React.useState(false);
  const count = (c.replies ?? []).length;
  const send = () => {
    const t = text.trim();
    if (!t) return;
    onReply?.(c.id, t);
    setText("");
    setOpen(false);
  };
  return (
    <li className="min-w-0">
      <div className="flex gap-3">
        <span aria-hidden className="mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-muted text-xs font-semibold text-muted-foreground">{initials(c.author)}</span>
        <div className="min-w-0 flex-1">
          <p className="m-0 text-sm"><strong className="font-semibold">{c.author}</strong>{c.time && <span className="ml-2 text-xs text-muted-foreground">{c.time}</span>}</p>
          <p className="m-0 mt-0.5 break-words text-sm text-foreground">{c.body}</p>
          <div className="flex items-center gap-1">
            {onReply && <button type="button" aria-expanded={open} onClick={() => setOpen((o) => !o)} className={cn("h-11 rounded-full px-2 text-xs font-medium text-muted-foreground transition-transform duration-100 active:scale-[0.97] [@media(hover:hover)]:hover:text-foreground", ring)}>{replyLabel}</button>}
            {count > 0 && <button type="button" aria-expanded={!folded} onClick={() => setFolded((f) => !f)} className={cn("h-11 rounded-full px-2 text-xs font-medium text-muted-foreground transition-transform duration-100 active:scale-[0.97] [@media(hover:hover)]:hover:text-foreground", ring)}>{folded ? `Show ${count} ${count === 1 ? "reply" : "replies"}` : "Hide replies"}</button>}
          </div>
          {open && (
            <div className="mb-2 flex items-end gap-2">
              <textarea aria-label={`${replyLabel} to ${c.author}`} value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }} rows={2} autoFocus className={cn("min-h-11 w-full min-w-0 resize-none rounded-xl border border-input bg-background px-3 py-2 text-sm text-foreground", ring)} />
              <button type="button" disabled={!text.trim()} onClick={send} className={cn("h-11 shrink-0 rounded-full bg-primary px-4 text-sm font-medium text-primary-foreground transition-transform duration-100 active:scale-[0.97] disabled:opacity-50", ring)}>Send</button>
            </div>
          )}
          {count > 0 && !folded && (
            <ul className={cn("m-0 mt-1 grid list-none gap-3 p-0", depth < maxDepth && "border-l border-border pl-3")}>
              {c.replies!.map((r) => <Node key={r.id} c={r} depth={depth + 1} maxDepth={maxDepth} onReply={onReply} replyLabel={replyLabel} />)}
            </ul>
          )}
        </div>
      </div>
    </li>
  );
}

/** Nested comments with fold and inline reply. Data stays with the caller. */
export const DiscussionThread = React.forwardRef<HTMLDivElement, DiscussionThreadProps>(
  ({ comments, onReply, maxDepth = 3, replyLabel = "Reply", className, ...props }, ref) => (
    <div ref={ref} className={cn("w-[28rem] min-w-0 max-w-full rounded-2xl border border-border bg-card p-4 text-card-foreground", className)} {...props}>
      <ul className="m-0 grid list-none gap-3 p-0">
        {comments.map((c) => <Node key={c.id} c={c} depth={0} maxDepth={maxDepth} onReply={onReply} replyLabel={replyLabel} />)}
      </ul>
    </div>
  ),
);
DiscussionThread.displayName = "DiscussionThread";
