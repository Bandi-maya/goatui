"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface MessageThreadRowProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  "aria-label": string;
  sender: string;
  /** e.g. "Dr. Rao's office". */
  subject: string;
  snippet?: string;
  /** Display time, e.g. "2h ago". */
  time: string;
  unread?: boolean;
  href?: string;
  onOpen?: () => void;
}

const IconLock = ({ size = 12 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <rect x="4" y="11" width="16" height="10" rx="2" />
    <path d="M8 11V7a4 4 0 0 1 8 0v4" />
  </svg>
);

/** Secure message thread row: sender, subject, snippet, unread state and a lock marker. */
const MessageThreadRow = React.forwardRef<HTMLElement, MessageThreadRowProps>(
  ({ className, "aria-label": ariaLabel, sender, subject, snippet, time, unread = false, href, onOpen, ...props }, ref) => {
    const inner = (
      <div className="flex items-center gap-3 px-4 py-3 sm:px-6">
        {unread && <span aria-hidden className="size-2 shrink-0 rounded-full bg-primary" />}
        <div className={cn("min-w-0 flex-1", !unread && "pl-5")}>
          <div className="flex items-baseline gap-2">
            <p className={cn("truncate text-sm text-foreground", unread ? "font-semibold" : "font-medium")}>{sender}</p>
            <span aria-hidden className="inline-flex shrink-0 items-center gap-1 text-[10px] uppercase tracking-widest text-muted-foreground">
              <IconLock />
              Secure
            </span>
          </div>
          <p className={cn("truncate text-sm", unread ? "font-medium text-foreground" : "text-muted-foreground")}>{subject}</p>
          {snippet && <p className="truncate text-xs text-muted-foreground">{snippet}</p>}
        </div>
        <p className="shrink-0 text-xs tabular-nums text-muted-foreground">{time}</p>
      </div>
    );
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full border-b border-border", className)} {...props}>
        {href ? (
          <a href={href} onClick={onOpen} className="block transition-colors hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            {inner}
          </a>
        ) : onOpen ? (
          <button type="button" onClick={onOpen} className="block w-full text-left transition-colors hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            {inner}
          </button>
        ) : (
          inner
        )}
      </section>
    );
  }
);
MessageThreadRow.displayName = "MessageThreadRow";

export { MessageThreadRow };
