"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type TicketMessageRole = "customer" | "agent" | "note";

export interface TicketMessage {
  id: string;
  author: string;
  role: TicketMessageRole;
  time: string;
  body: string;
}

export interface TicketThreadProps extends React.HTMLAttributes<HTMLDivElement> {
  messages?: TicketMessage[];
  title?: string;
}

const DEFAULT_MESSAGES: TicketMessage[] = [
  { id: "t1", author: "Ravi", role: "customer", time: "09:41", body: "The GST line on the November invoice looks counted twice. Can someone check?" },
  { id: "t2", author: "Maya", role: "note", time: "09:52", body: "Reproduced on a test workspace. Billing engine applies the rate to the discounted subtotal twice when a coupon is present." },
  { id: "t3", author: "Maya", role: "agent", time: "10:05", body: "Thanks for flagging this. We found the bug: it only happens when a coupon is applied. A fix is going out today and we will re-issue the invoice." },
];

const TicketThread = React.forwardRef<HTMLDivElement, TicketThreadProps>(
  ({ className, messages = DEFAULT_MESSAGES, title = "Ticket #4821", ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-5",
        "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
        className
      )}
      {...props}
    >
      <h3 className="mb-2 font-serif text-lg text-foreground">{title}</h3>
      <ol className="flex flex-col gap-3">
        {messages.map((m) => (
          <li
            key={m.id}
            className={cn(
              "rounded-md border p-3",
              m.role === "note"
                ? "border-dashed border-warning/40 bg-warning/5"
                : "border-border bg-background"
            )}
          >
            <div className="flex items-baseline gap-2">
              <span className="text-sm font-medium text-foreground">{m.author}</span>
              <span
                className={cn(
                  "rounded px-1.5 text-[11px]",
                  m.role === "note"
                    ? "bg-warning/10 text-warning"
                    : m.role === "agent"
                      ? "bg-primary/10 text-primary"
                      : "bg-muted text-muted-foreground"
                )}
              >
                {m.role === "note" ? "Internal note" : m.role}
              </span>
              <span className="ml-auto text-[11px] tabular-nums text-muted-foreground">{m.time}</span>
            </div>
            <p className="mt-1 text-sm leading-relaxed text-foreground">{m.body}</p>
          </li>
        ))}
      </ol>
    </div>
  )
);
TicketThread.displayName = "TicketThread";

export { TicketThread };
