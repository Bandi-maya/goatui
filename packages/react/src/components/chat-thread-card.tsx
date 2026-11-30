"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ChatMessage {
  id: string | number;
  /** "me" renders right-aligned. */
  from: "me" | "peer";
  text: string;
}

export interface ChatThreadCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "title"> {
  peerName: string;
  peerInitials?: string;
  /** Presence line when idle, e.g. "online". */
  presence?: string;
  messages?: readonly ChatMessage[];
  defaultMessages?: readonly ChatMessage[];
  onMessagesChange?: (messages: ChatMessage[]) => void;
  onSend?: (text: string) => void;
  /** When set, a simulated peer reply arrives after sending. */
  replyText?: string;
  /** Milliseconds before the simulated reply. Default 1600. */
  replyDelay?: number;
  placeholder?: string;
}

/** A small chat thread with a composer and an optional simulated reply. */
const ChatThreadCard = React.forwardRef<HTMLDivElement, ChatThreadCardProps>(
  (
    {
      peerName,
      peerInitials,
      presence = "online",
      messages,
      defaultMessages = [],
      onMessagesChange,
      onSend,
      replyText,
      replyDelay = 1600,
      placeholder,
      className,
      ...props
    },
    ref
  ) => {
    const [inner, setInner] = React.useState<ChatMessage[]>([...defaultMessages]);
    const msgs = messages ? [...messages] : inner;
    const [draft, setDraft] = React.useState("");
    const [typing, setTyping] = React.useState(false);
    const listRef = React.useRef<HTMLUListElement>(null);
    const nextId = React.useRef(1);
    const update = (next: ChatMessage[]) => {
      if (!messages) setInner(next);
      onMessagesChange?.(next);
    };
    const send = () => {
      const t = draft.trim();
      if (!t) return;
      update([...msgs, { id: nextId.current++, from: "me", text: t }]);
      setDraft("");
      onSend?.(t);
      if (replyText) {
        setTyping(true);
        setTimeout(() => {
          setTyping(false);
          update([...msgs, { id: nextId.current++, from: "me", text: t }, { id: nextId.current++, from: "peer", text: replyText }]);
        }, replyDelay);
      }
    };
    React.useEffect(() => {
      const el = listRef.current;
      el?.scrollTo?.({ top: el.scrollHeight });
    }, [msgs, typing]);
    const av = peerInitials ?? peerName.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
    return (
      <div ref={ref} className={cn("flex w-full max-w-sm flex-col rounded-xl border border-border bg-card p-4 shadow-sm", className)} {...props}>
        <header className="flex items-center gap-2.5">
          <span aria-hidden="true" className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
            {av}
          </span>
          <div>
            <strong className="block text-xs font-semibold text-foreground">{peerName}</strong>
            <span aria-live="polite" className="text-[11px] text-muted-foreground">{typing ? "typing…" : presence}</span>
          </div>
        </header>
        <ul ref={listRef} aria-live="polite" className="mt-3 flex max-h-56 flex-col gap-1.5 overflow-y-auto">
          {msgs.map((m) => (
            <li
              key={m.id}
              className={cn(
                "max-w-[80%] rounded-2xl px-3 py-1.5 text-xs leading-relaxed",
                m.from === "me" ? "self-end rounded-br-sm bg-primary text-primary-foreground" : "self-start rounded-bl-sm bg-muted text-foreground"
              )}
            >
              {m.text}
            </li>
          ))}
          {typing && (
            <li aria-hidden="true" className="flex gap-1 self-start rounded-2xl rounded-bl-sm bg-muted px-3 py-2">
              <i className="h-1.5 w-1.5 animate-pulse rounded-full bg-muted-foreground/60" />
              <i className="h-1.5 w-1.5 animate-pulse rounded-full bg-muted-foreground/60 [animation-delay:150ms]" />
              <i className="h-1.5 w-1.5 animate-pulse rounded-full bg-muted-foreground/60 [animation-delay:300ms]" />
            </li>
          )}
        </ul>
        <div className="mt-3 flex items-center gap-1.5">
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") send();
            }}
            placeholder={placeholder ?? `Message ${peerName}…`}
            aria-label="Message"
            className="h-11 min-w-0 flex-1 rounded-full border border-border bg-card px-3.5 text-xs text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
          <button
            type="button"
            aria-label="Send"
            disabled={!draft.trim()}
            onClick={send}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m22 2-7 20-4-9-9-4z" /><path d="M22 2 11 13" /></svg>
          </button>
        </div>
      </div>
    );
  }
);
ChatThreadCard.displayName = "ChatThreadCard";

export { ChatThreadCard };
