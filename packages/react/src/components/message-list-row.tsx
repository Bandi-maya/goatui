"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface MessageListRowProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect"> {
  sender: string;
  subject: string;
  snippet?: string;
  /** Time text, for example "9:41 AM". */
  time: string;
  unread?: boolean;
  starred?: boolean;
  hasAttachment?: boolean;
  selected?: boolean;
  onOpen?: () => void;
}

/** Inbox list row. Unread is a dot, bold text and a hidden word. */
export const MessageListRow = React.forwardRef<HTMLButtonElement, MessageListRowProps>(({ sender, subject, snippet, time, unread, starred, hasAttachment, selected, onOpen, className, label, ...props }, ref) => (
  <button ref={ref} type="button" onClick={onOpen} aria-current={selected || undefined} aria-label={label} className={cn("box-border grid w-full max-w-lg appearance-none grid-cols-[0.75rem_minmax(0,1fr)_auto] items-start gap-x-3 gap-y-0.5 rounded-xl border px-3 py-2.5 text-left transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", selected ? "border-primary bg-primary/10" : "border-border bg-card", className)} {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}>
    <span aria-hidden className={cn("mt-1.5 h-2.5 w-2.5 rounded-full", unread ? "bg-primary" : "bg-transparent")} />
    <span className={cn("truncate text-sm text-foreground", unread ? "font-bold" : "font-medium")}>{unread && <span className="sr-only">Unread, </span>}{sender}</span>
    <span className="flex items-center gap-1.5 text-xs tabular-nums text-muted-foreground">{starred && <span aria-label="Starred">{"\u2605"}</span>}{hasAttachment && <svg role="img" aria-label="Has attachment" viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.5l-8.5 8.5a5 5 0 0 1-7-7L14 5.5a3.5 3.5 0 0 1 5 5L10.5 19a2 2 0 0 1-3-3L15 8.5" /></svg>}{time}</span>
    <span className={cn("col-span-2 col-start-2 truncate text-sm", unread ? "font-semibold text-foreground" : "text-foreground")}>{subject}</span>
    {snippet && <span className="col-span-2 col-start-2 truncate text-xs text-muted-foreground">{snippet}</span>}
  </button>
));
MessageListRow.displayName = "MessageListRow";
