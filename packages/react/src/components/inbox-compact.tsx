"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { useControllable } from "../lib/select-shared";
import { ArrowLeftIcon } from "../lib/date-shared";
import type { InboxThread } from "./inbox-layout";

export interface InboxCompactProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect" | "title"> {
  threads?: InboxThread[];
  selectedThreadId?: string;
  defaultSelectedThreadId?: string;
  onSelect?: (threadId: string | undefined) => void;
  renderConversation?: (thread: InboxThread) => React.ReactNode;
  composer?: React.ReactNode;
  title?: React.ReactNode;
}

/** Migration of gallery support-inbox-2 (goat-blocks): single-column inbox; selecting a thread swaps list for conversation with a back button. */
export const InboxCompact = React.forwardRef<HTMLDivElement, InboxCompactProps>(function InboxCompact(
  { className, threads = [], selectedThreadId, defaultSelectedThreadId, onSelect, renderConversation, composer, title = "Inbox", ...props }, ref
) {
  const [sel, setSel] = useControllable<string | undefined>(selectedThreadId, defaultSelectedThreadId, onSelect);
  const current = threads.find((t) => t.id === sel);

  return (
    <div ref={ref} className={cn("flex w-full flex-col overflow-hidden", className)} {...props}>
      <div className="flex items-center gap-2 border-b border-border px-4 py-3">
        {current && (
          <button type="button" aria-label="Back to inbox" onClick={() => setSel(undefined)} className={cn("rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground", FOCUS_RING)}>
            <ArrowLeftIcon />
          </button>
        )}
        <h2 className="truncate text-sm font-semibold text-foreground">{current ? current.subject : title}</h2>
      </div>
      {current ? (
        <>
          <div className="flex-1 overflow-y-auto p-4">
            {renderConversation ? renderConversation(current) : (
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
            )}
          </div>
          {composer && <div className="border-t border-border p-3">{composer}</div>}
        </>
      ) : (
        <ul role="listbox" aria-label="Threads" className="flex-1 divide-y divide-border overflow-y-auto">
          {threads.map((t) => (
            <li key={t.id}>
              <button
                type="button"
                role="option"
                aria-selected={false}
                onClick={() => setSel(t.id)}
                className={cn("flex w-full flex-col gap-0.5 px-4 py-3 text-left transition-colors hover:bg-muted/60", FOCUS_RING)}
              >
                <span className="flex items-center justify-between gap-2">
                  <span className={cn("truncate text-sm", t.unread ? "font-bold text-foreground" : "font-medium text-foreground")}>
                    {t.unread && <span className="me-1.5 inline-block size-1.5 rounded-full bg-primary align-middle" aria-label="unread" />}
                    {t.subject}
                  </span>
                  {t.time && <span className="shrink-0 text-xs text-muted-foreground">{t.time}</span>}
                </span>
                {t.preview && <span className="truncate text-xs text-muted-foreground">{t.preview}</span>}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
});
