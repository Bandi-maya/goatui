"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ConversationRowProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "title"> {
  name: string;
  /** Last message text. */
  preview: string;
  /** Time or date text, such as 09:41. */
  time: string;
  unread?: number;
  muted?: boolean;
  pinned?: boolean;
  selected?: boolean;
  /** Initials for the avatar. Taken from the name when omitted. */
  initials?: string;
}

/** A row in a conversation list. Unread chats show the count in a badge and the name and preview turn bold. Muted and pinned are shown with words for screen readers and marks on screen. */
const ConversationRow = React.forwardRef<HTMLButtonElement, ConversationRowProps>(({ name, preview, time, unread = 0, muted = false, pinned = false, selected = false, initials, className, type = "button", ...props }, ref) => {
  const ini = initials ?? name.split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();
  return (
    <button ref={ref} type={type} aria-current={selected ? "true" : undefined} className={cn("flex min-h-16 w-full items-center gap-3 rounded-md border-2 px-3 py-2 text-left active:scale-[0.99]", selected ? "border-foreground bg-muted" : "border-transparent hover:bg-muted", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background", className)} {...props}>
      <span aria-hidden className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-border bg-card text-sm font-semibold text-foreground">{ini}</span>
      <span className="min-w-0 flex-1">
        <span className="flex items-baseline justify-between gap-2"><span className={cn("truncate text-sm text-foreground", unread > 0 ? "font-semibold" : "font-medium")}>{name}</span><span className="shrink-0 text-xs tabular-nums text-muted-foreground">{time}</span></span>
        <span className="flex items-center justify-between gap-2">
          <span className={cn("truncate text-sm", unread > 0 ? "font-medium text-foreground" : "text-muted-foreground")}>{preview}</span>
          <span className="flex shrink-0 items-center gap-1.5 text-muted-foreground">
            {muted && <><svg viewBox="0 0 20 20" aria-hidden className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 8v4h3l4 3V5L7 8zM14 7l4 6M18 7l-4 6" /></svg><span className="sr-only">Muted</span></>}
            {pinned && <><svg viewBox="0 0 20 20" aria-hidden className="h-4 w-4" fill="currentColor"><path d="M7 3h6l-1 5 3 3H5l3-3zM10 11v6" stroke="currentColor" strokeWidth="1.5" /></svg><span className="sr-only">Pinned</span></>}
            {unread > 0 && <span className="min-w-5 rounded-md bg-foreground px-1.5 py-0.5 text-center text-[11px] font-semibold tabular-nums text-background"><span aria-hidden>{unread > 99 ? "99+" : unread}</span><span className="sr-only">{unread} unread</span></span>}
          </span>
        </span>
      </span>
    </button>
  );
});
ConversationRow.displayName = "ConversationRow";

export { ConversationRow };
