"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ReplyPreviewStripProps extends React.HTMLAttributes<HTMLDivElement> {
  author: string;
  /** The message being replied to. Long text is cut to one line. */
  text: string;
  /** Kind of attachment, such as Photo, shown before the text. */
  kind?: string;
  onCancel?: () => void;
}

/** The strip above the composer while replying. A bar on the left, the author, one line of the original and a close button. */
const ReplyPreviewStrip = React.forwardRef<HTMLDivElement, ReplyPreviewStripProps>(({ author, text, kind, onCancel, className, ...props }, ref) => (
  <div ref={ref} role="group" aria-label={`Replying to ${author}`} className={cn("flex items-center gap-3 rounded-md border border-border bg-card py-1 pl-3 pr-1", className)} {...props}>
    <span aria-hidden className="h-9 w-1 shrink-0 rounded-md bg-foreground" />
    <div className="min-w-0 flex-1">
      <p className="truncate text-xs font-semibold text-foreground">Replying to {author}</p>
      <p className="truncate text-sm text-muted-foreground">{kind && <span className="mr-1 font-medium text-foreground">{kind}</span>}{text}</p>
    </div>
    {onCancel && <button type="button" aria-label="Cancel reply" onClick={onCancel} className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-md text-foreground active:scale-[0.92]", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background")}><svg viewBox="0 0 20 20" aria-hidden className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 5l10 10M15 5L5 15" /></svg></button>}
  </div>
));
ReplyPreviewStrip.displayName = "ReplyPreviewStrip";

export { ReplyPreviewStrip };
