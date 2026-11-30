"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TicketMessage { id: string; author: string; kind: "customer" | "agent" | "note"; time: string; body: string }
export interface TicketConversationProps extends React.HTMLAttributes<HTMLElement> {
  messages: TicketMessage[];
  /** Whether internal notes start visible. */
  defaultShowNotes?: boolean;
}

/** A support thread. Customer messages sit left, agent replies right, and internal notes are dashed amber cards that a switch shows or hides. */
const TicketConversation = React.forwardRef<HTMLElement, TicketConversationProps>(({ messages, defaultShowNotes = true, className, ...props }, ref) => {
  const [notes, setNotes] = React.useState(defaultShowNotes);
  const count = messages.filter((m) => m.kind === "note").length;
  const shown = messages.filter((m) => notes || m.kind !== "note");
  return (
    <section ref={ref} aria-label="Ticket conversation" className={cn("w-[34rem] max-w-full", className)} {...props}>
      <button type="button" role="switch" aria-checked={notes} onClick={() => setNotes(!notes)} className="mb-3 inline-flex h-11 items-center gap-2 rounded-full border border-border px-4 text-sm text-foreground transition-transform duration-100 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
        <span aria-hidden className={cn("relative h-5 w-9 rounded-full transition-colors", notes ? "bg-primary" : "bg-muted")}><span className={cn("absolute top-0.5 h-4 w-4 rounded-full bg-background shadow transition-[left]", notes ? "left-[18px]" : "left-0.5")} /></span>
        Internal notes ({count})
      </button>
      <ol className="m-0 flex list-none flex-col gap-3 p-0">
        {shown.map((m) => (
          <li key={m.id} className={cn("flex min-w-0", m.kind === "agent" ? "justify-end" : "justify-start")}>
            <div className={cn("max-w-[85%] min-w-0 rounded-2xl px-3.5 py-2.5 text-sm", m.kind === "customer" && "bg-muted text-foreground", m.kind === "agent" && "bg-primary text-primary-foreground", m.kind === "note" && "border border-dashed border-amber-500/60 bg-amber-500/10 text-foreground")}>
              <p className="m-0 text-xs opacity-75"><span className="font-semibold">{m.author}</span>{m.kind === "note" && <span> · internal note</span>} · {m.time}</p>
              <p className="m-0 mt-1 break-words leading-relaxed">{m.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
});
TicketConversation.displayName = "TicketConversation";
export { TicketConversation };
