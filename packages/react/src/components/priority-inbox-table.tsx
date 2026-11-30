"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { StarIcon } from "../lib/table-shared";
import { Checkbox } from "./checkbox";
import { FOCUS_RING } from "./check-box";

export interface InboxMessage {
  id?: string | number;
  from: string;
  subject: string;
  time: string;
  unread?: boolean;
  starred?: boolean;
}

export interface PriorityInboxTableProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "onSelect"> {
  messages?: InboxMessage[];
  onOpen?: (message: InboxMessage) => void;
  onStarChange?: (subject: string, starred: boolean) => void;
}

const DEMO_MESSAGES: InboxMessage[] = [
  { from: "Vercel", subject: "Deployment goatui@main succeeded", time: "9:04", unread: true, starred: true },
  { from: "Figma", subject: "Meera commented on Table family v2", time: "8:41", unread: true, starred: false },
  { from: "GitHub", subject: "[goatui] PR #111822: spring presets", time: "8:12", unread: false, starred: false },
  { from: "Linear", subject: "GOAT-88 assigned to you", time: "Yesterday", unread: false, starred: true },
  { from: "Stripe", subject: "Payout of ₹42,800 initiated", time: "Yesterday", unread: false, starred: false },
];

/** Inbox rows with star toggle, unread state, and click-to-read. */
const PriorityInboxTable = React.forwardRef<HTMLDivElement, PriorityInboxTableProps>(
  ({ messages = DEMO_MESSAGES, onOpen, onStarChange, className, ...props }, ref) => {
    const [stars, setStars] = React.useState<Set<string>>(new Set(messages.filter((m) => m.starred).map((m) => m.subject)));
    const [read, setRead] = React.useState<Set<string>>(new Set());
    const toggleStar = (s: string) => {
      setStars((x) => {
        const n = new Set(x);
        const on = !n.has(s);
        if (on) n.add(s);
        else n.delete(s);
        onStarChange?.(s, on);
        return n;
      });
    };
    return (
      <div ref={ref} role="table" aria-label="Inbox" className={cn("w-full overflow-hidden rounded-xl border border-border bg-card", className)} {...props}>
        {messages.map((m) => {
          const unread = (m.unread ?? false) && !read.has(m.subject);
          const open = () => {
            setRead((x) => new Set(x).add(m.subject));
            onOpen?.(m);
          };
          return (
            <div
              key={m.subject}
              role="row"
              tabIndex={0}
              onClick={open}
              onKeyDown={(e) => e.key === "Enter" && open()}
              className={cn(
                "flex cursor-pointer items-center gap-2 border-b border-border px-3 py-2.5 transition-colors last:border-0 hover:bg-muted/40",
                unread && "bg-primary/[0.04]",
                FOCUS_RING
              )}
            >
              <span onClick={(e) => e.stopPropagation()}>
                <Checkbox aria-label={`Select message from ${m.from}`} />
              </span>
              <button
                type="button"
                aria-pressed={stars.has(m.subject)}
                aria-label={`Star message from ${m.from}`}
                onClick={(e) => {
                  e.stopPropagation();
                  toggleStar(m.subject);
                }}
                className={cn(
                  "grid size-7 shrink-0 place-items-center rounded-md transition-colors",
                  stars.has(m.subject) ? "text-warning" : "text-muted-foreground/40 hover:text-warning",
                  FOCUS_RING
                )}
              >
                <StarIcon size={15} filled={stars.has(m.subject)} />
              </button>
              <span className={cn("w-16 shrink-0 truncate text-[12px]", unread ? "font-bold text-foreground" : "font-medium text-muted-foreground")}>{m.from}</span>
              <span className={cn("min-w-0 flex-1 truncate text-[12px]", unread ? "font-semibold text-foreground" : "text-muted-foreground")}>{m.subject}</span>
              <span className="shrink-0 text-[11px] tabular-nums text-muted-foreground">{m.time}</span>
            </div>
          );
        })}
      </div>
    );
  }
);
PriorityInboxTable.displayName = "PriorityInboxTable";

export { PriorityInboxTable };
