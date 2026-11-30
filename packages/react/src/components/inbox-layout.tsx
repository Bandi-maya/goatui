"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { useControllable } from "../lib/select-shared";

export interface InboxThreadMessage {
  id: string;
  author: string;
  text: React.ReactNode;
  time?: string;
  own?: boolean;
}

export interface InboxThread {
  id: string;
  subject: string;
  preview?: string;
  time?: string;
  unread?: boolean;
  tag?: string;
  messages: InboxThreadMessage[];
}

export interface InboxQueue {
  id: string;
  label: string;
  count?: number;
}

export interface InboxLayoutProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  queues?: InboxQueue[];
  activeQueueId?: string;
  onQueueSelect?: (id: string) => void;
  threads?: InboxThread[];
  selectedThreadId?: string;
  defaultSelectedThreadId?: string;
  onSelect?: (threadId: string) => void;
  /** Render the conversation pane; defaults to a message bubble list. */
  renderConversation?: (thread: InboxThread | undefined) => React.ReactNode;
  /** Composer slot rendered under the conversation. */
  composer?: React.ReactNode;
  emptyConversation?: React.ReactNode;
}

/** Migration of gallery support-inbox-1 (goat-blocks): queue rail, thread list, conversation pane. */
export const InboxLayout = React.forwardRef<HTMLDivElement, InboxLayoutProps>(function InboxLayout(
  { className, queues = [], activeQueueId, onQueueSelect, threads = [], selectedThreadId, defaultSelectedThreadId, onSelect, renderConversation, composer, emptyConversation = "Select a conversation", ...props }, ref
) {
  const [sel, setSel] = useControllable<string | undefined>(selectedThreadId, defaultSelectedThreadId, onSelect ? (v) => { if (v !== undefined) onSelect(v); } : undefined);
  const [queue, setQueue] = useControllable<string | undefined>(activeQueueId, queues[0]?.id, onQueueSelect ? (v) => { if (v !== undefined) onQueueSelect(v); } : undefined);
  const current = threads.find((t) => t.id === sel);

  return (
    <div ref={ref} className={cn("flex w-full flex-col overflow-hidden border-t border-border lg:flex-row", className)} {...props}>
      {queues.length > 0 && (
        <nav aria-label="Queues" className="shrink-0 border-b border-border lg:w-52 lg:border-b-0 lg:border-e">
          <ul className="flex gap-1 overflow-x-auto p-2 lg:flex-col">
            {queues.map((q) => {
              const active = q.id === queue;
              return (
                <li key={q.id}>
                  <button
                    type="button"
                    aria-current={active || undefined}
                    onClick={() => setQueue(q.id)}
                    className={cn(
                      "flex w-full items-center justify-between gap-2 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                      FOCUS_RING,
                      active ? "bg-muted text-foreground" : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
                    )}
                  >
                    {q.label}
                    {q.count != null && <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-semibold tabular-nums text-muted-foreground">{q.count}</span>}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
      <div className="shrink-0 overflow-y-auto border-b border-border lg:w-80 lg:border-b-0 lg:border-e">
        <ul role="listbox" aria-label="Threads" className="divide-y divide-border">
          {threads.map((t) => {
            const active = t.id === sel;
            return (
              <li key={t.id}>
                <button
                  type="button"
                  role="option"
                  aria-selected={active}
                  onClick={() => setSel(t.id)}
                  className={cn("flex w-full flex-col gap-0.5 px-4 py-3 text-left transition-colors", FOCUS_RING, active ? "bg-muted" : "hover:bg-muted/60")}
                >
                  <span className="flex items-center justify-between gap-2">
                    <span className={cn("truncate text-sm", t.unread ? "font-bold text-foreground" : "font-medium text-foreground")}>
                      {t.unread && <span className="me-1.5 inline-block size-1.5 rounded-full bg-primary align-middle" aria-label="unread" />}
                      {t.subject}
                    </span>
                    {t.time && <span className="shrink-0 text-xs text-muted-foreground">{t.time}</span>}
                  </span>
                  {t.preview && <span className="truncate text-xs text-muted-foreground">{t.preview}</span>}
                  {t.tag && <span className="mt-1 inline-block w-fit rounded-full border border-border px-2 py-0.5 text-[10px] font-semibold text-muted-foreground">{t.tag}</span>}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          {current ? (
            renderConversation ? renderConversation(current) : (
              <div className="flex flex-col gap-4">
                {current.messages.map((m) => (
                  <div key={m.id} className={cn("flex flex-col gap-1", m.own && "items-end")}>
                    <span className="text-xs font-semibold text-muted-foreground">{m.author}{m.time && <> &middot; {m.time}</>}</span>
                    <div className={cn("max-w-[85%] rounded-2xl px-4 py-2.5 text-sm", m.own ? "bg-primary text-primary-foreground" : "bg-muted text-foreground")}>
                      {m.text}
                    </div>
                  </div>
                ))}
              </div>
            )
          ) : (
            <div className="flex h-full min-h-32 items-center justify-center text-sm text-muted-foreground">{emptyConversation}</div>
          )}
        </div>
        {composer && current && <div className="border-t border-border p-3 sm:p-4">{composer}</div>}
      </div>
    </div>
  );
});
