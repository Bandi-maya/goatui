"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ReviewReplyRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  author: string;
  /** Stars from 1 to 5. */
  rating: 1 | 2 | 3 | 4 | 5;
  text: string;
  /** Existing reply from the restaurant. */
  reply?: string;
  onReply?: (reply: string) => void;
}

const F = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/** A customer review with a reply box. Author, rating written as 4 of 5, the text, and either the reply that was sent or a Reply button that opens a box with a character count (500 at most), Send and Cancel. */
const ReviewReplyRow = React.forwardRef<HTMLDivElement, ReviewReplyRowProps>(({ author, rating, text, reply, onReply, className, ...props }, ref) => {
  const [sent, setSent] = React.useState(reply), [open, setOpen] = React.useState(false), [draft, setDraft] = React.useState(""), id = React.useId();
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card p-3", className)} {...props}>
      <p className="flex items-baseline justify-between gap-2"><span className="text-sm font-semibold text-foreground">{author}</span><span className="text-xs font-semibold tabular-nums text-foreground" aria-label={`${rating} of 5 stars`}>{"*".repeat(rating)}{"-".repeat(5 - rating)} {rating} of 5</span></p>
      <p className="mt-1 text-sm text-foreground">{text}</p>
      {sent && <p className="mt-2 border-l-4 border-foreground pl-3 text-sm text-foreground"><span className="block text-xs font-semibold text-muted-foreground">Your reply</span>{sent}</p>}
      {!sent && !open && <button type="button" onClick={() => setOpen(true)} className={cn("mt-2 min-h-10 rounded-md border-2 border-foreground px-3 text-sm font-semibold text-foreground", F)}>Reply</button>}
      {!sent && open && <div className="mt-2"><label htmlFor={id} className="sr-only">Reply to {author}</label><textarea id={id} value={draft} maxLength={500} rows={3} onChange={(e) => setDraft(e.target.value)} className={cn("w-full rounded-md border-2 border-border bg-transparent p-2 text-sm text-foreground", F)} /><div className="mt-1 flex items-center gap-2"><span className="flex-1 text-xs tabular-nums text-muted-foreground">{draft.length} of 500</span><button type="button" onClick={() => { setOpen(false); setDraft(""); }} className={cn("min-h-10 rounded-md px-2 text-sm text-foreground underline underline-offset-2", F)}>Cancel</button><button type="button" disabled={draft.trim() === ""} onClick={() => { const t = draft.trim(); setSent(t); setOpen(false); onReply?.(t); }} className={cn("min-h-10 rounded-md border-2 border-foreground bg-foreground px-3 text-sm font-semibold text-background disabled:border-border disabled:bg-transparent disabled:text-muted-foreground", F)}>Send</button></div></div>}
    </div>
  );
});
ReviewReplyRow.displayName = "ReviewReplyRow";

export { ReviewReplyRow };
