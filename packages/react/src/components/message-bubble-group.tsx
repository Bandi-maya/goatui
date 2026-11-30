"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GroupMessage { id: string; text: string; time?: string }
export interface MessageBubbleGroupProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  messages: readonly GroupMessage[];
  /** Sent by the user. Aligns right and uses the primary fill. */
  own?: boolean;
  author?: string;
  /** Delivery status shown under the last bubble, for example a ReadTicks. */
  status?: React.ReactNode;
}

/** Consecutive messages from one sender. Corners tighten between bubbles and only the last bubble has a tail. Time shows on the last bubble. */
const MessageBubbleGroup = React.forwardRef<HTMLDivElement, MessageBubbleGroupProps>(({ messages, own = false, author, status, className, ...props }, ref) => (
  <div ref={ref} role="group" aria-label={`${own ? "You" : author ?? "Contact"}, ${messages.length} ${messages.length === 1 ? "message" : "messages"}`} className={cn("flex max-w-[85%] flex-col gap-0.5", own ? "ml-auto items-end" : "mr-auto items-start", className)} {...props}>
    {!own && author && <span className="mb-0.5 px-1 text-xs font-medium text-muted-foreground">{author}</span>}
    {messages.map((m, i) => {
      const last = i === messages.length - 1, first = i === 0;
      return (
        <div key={m.id} className={cn("relative whitespace-pre-wrap break-words px-3 py-2 text-sm", own ? "bg-primary text-primary-foreground" : "bg-muted text-foreground", "rounded-md", own ? (!first && "rounded-tr-[4px]") : (!first && "rounded-tl-[4px]"), own ? (!last && "rounded-br-[4px]") : (!last && "rounded-bl-[4px]"), last && (own ? "rounded-br-none" : "rounded-bl-none"))}>
          {m.text}
          {last && <span aria-hidden className={cn("absolute bottom-0 h-2 w-2.5", own ? "-right-1.5 bg-primary" : "-left-1.5 bg-muted")} style={{ clipPath: own ? "polygon(0 0, 0 100%, 100% 100%)" : "polygon(100% 0, 100% 100%, 0 100%)" }} />}
          {last && m.time && <span className={cn("ml-2 inline-block translate-y-0.5 text-[10px] tabular-nums", own ? "text-primary-foreground" : "text-muted-foreground")}>{m.time}</span>}
        </div>
      );
    })}
    {status && <div className="px-1 pt-0.5">{status}</div>}
  </div>
));
MessageBubbleGroup.displayName = "MessageBubbleGroup";

export { MessageBubbleGroup };
