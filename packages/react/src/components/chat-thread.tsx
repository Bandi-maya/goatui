"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ChatMessage {
  id: string;
  /** "me" bubbles sit on the right in the primary colour. */
  from: "me" | "them";
  text: string;
  /** Optional short timestamp shown under the bubble. */
  time?: string;
}

export interface ChatThreadProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSubmit"> {
  messages: readonly ChatMessage[];
  /** Shows the animated typing indicator after the last message. */
  typing?: boolean;
  /** When set, a composer is rendered and this is called with the trimmed text. */
  onSend?: (text: string) => void;
  placeholder?: string;
  /** Accessible name for the message log. */
  label?: string;
}

const ChatThread = React.forwardRef<HTMLDivElement, ChatThreadProps>(
  ({ messages, typing = false, onSend, placeholder = "Write a message", label = "Conversation", className, ...props }, ref) => {
    const [draft, setDraft] = React.useState("");
    const endRef = React.useRef<HTMLDivElement>(null);
    React.useEffect(() => {
      endRef.current?.scrollIntoView?.({ block: "end" });
    }, [messages.length, typing]);
    const submit = (e: React.FormEvent) => {
      e.preventDefault();
      const text = draft.trim();
      if (!text) return;
      onSend?.(text);
      setDraft("");
    };
    return (
      <div
        ref={ref}
        className={cn("flex w-full flex-col overflow-hidden rounded-2xl border border-border/60 bg-background/60 backdrop-blur-xl", className)}
        {...props}
      >
        <div role="log" aria-label={label} aria-live="polite" className="flex max-h-80 flex-col gap-2 overflow-y-auto p-4">
          {messages.map((m) => (
            <div key={m.id} className={cn("flex max-w-[80%] flex-col", m.from === "me" ? "items-end self-end" : "items-start self-start")}>
              <p
                className={cn(
                  "rounded-2xl px-3.5 py-2 text-sm leading-snug",
                  m.from === "me" ? "rounded-br-md bg-primary text-primary-foreground" : "rounded-bl-md bg-muted text-foreground"
                )}
              >
                {m.text}
              </p>
              {m.time && <span className="mt-0.5 text-[11px] text-muted-foreground">{m.time}</span>}
            </div>
          ))}
          {typing && (
            <div role="status" aria-label="Typing" className="flex w-fit items-center gap-1 self-start rounded-2xl rounded-bl-md bg-muted px-3.5 py-3">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="size-1.5 animate-bounce rounded-full bg-muted-foreground motion-reduce:animate-none"
                  style={{ animationDelay: `${i * 120}ms` }}
                />
              ))}
            </div>
          )}
          <div ref={endRef} />
        </div>
        {onSend && (
          <form onSubmit={submit} className="flex items-center gap-2 border-t border-border/60 p-2">
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder={placeholder}
              aria-label={placeholder}
              className="min-h-11 flex-1 rounded-full bg-transparent px-3 text-sm text-foreground outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
            />
            <button
              type="submit"
              disabled={!draft.trim()}
              className="min-h-11 rounded-full bg-primary px-4 text-sm font-medium text-primary-foreground transition-[transform,opacity] active:scale-[0.97] disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              Send
            </button>
          </form>
        )}
      </div>
    );
  }
);
ChatThread.displayName = "ChatThread";

export { ChatThread };
