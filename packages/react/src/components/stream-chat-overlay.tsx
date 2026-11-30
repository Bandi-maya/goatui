"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface StreamChatMessage {
  id: string;
  author: string;
  text: string;
  /** Marks the streamer or a moderator. */
  badge?: string;
}

export interface StreamChatOverlayProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  messages: readonly StreamChatMessage[];
  /** Called with trimmed, non-empty text. */
  onSend?: (text: string) => void;
  /** Show only the newest N messages. */
  maxVisible?: number;
  disabled?: boolean;
  disabledText?: string;
  placeholder?: string;
  emptyText?: string;
}

/** Live chat panel. A polite log of the newest messages and a send box. Blank messages are not sent. */
const StreamChatOverlay = React.forwardRef<HTMLDivElement, StreamChatOverlayProps>(({ messages, onSend, maxVisible = 50, disabled = false, disabledText = "Chat is off.", placeholder = "Say something", emptyText = "No messages yet.", className, ...props }, ref) => {
  const [text, setText] = React.useState("");
  const end = React.useRef<HTMLDivElement | null>(null);
  const shown = messages.slice(-Math.max(1, maxVisible));
  React.useEffect(() => { if (typeof end.current?.scrollIntoView === "function") end.current.scrollIntoView({ block: "end" }); }, [shown.length]);
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const t = text.trim();
    if (!t || disabled) return;
    onSend?.(t);
    setText("");
  };
  return (
    <div ref={ref} className={cn("flex h-80 w-72 flex-col rounded-2xl border border-border bg-card/90 text-card-foreground", className)} {...props}>
      <div role="log" aria-label="Live chat" aria-live="polite" className="flex-1 space-y-1 overflow-y-auto p-3 text-sm">
        {shown.length === 0 && <p className="text-xs text-muted-foreground">{emptyText}</p>}
        {shown.map((m) => (
          <p key={m.id}>
            {m.badge && <span className="mr-1 rounded bg-primary/15 px-1 text-[10px] font-semibold text-primary">{m.badge}</span>}
            <span className="font-semibold">{m.author}</span> <span className="text-foreground/90">{m.text}</span>
          </p>
        ))}
        <div ref={end} />
      </div>
      {disabled ? <p className="border-t border-border p-3 text-center text-xs text-muted-foreground">{disabledText}</p> : (
        <form onSubmit={submit} className="flex gap-2 border-t border-border p-2">
          <input aria-label="Chat message" value={text} onChange={(e) => setText(e.target.value)} placeholder={placeholder} maxLength={300} className="min-h-9 min-w-0 flex-1 rounded-lg border border-border bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
          <button type="submit" disabled={!text.trim()} className="min-h-9 cursor-pointer rounded-lg bg-primary px-3 text-sm font-medium text-primary-foreground disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Send</button>
        </form>
      )}
    </div>
  );
});
StreamChatOverlay.displayName = "StreamChatOverlay";

export { StreamChatOverlay };
