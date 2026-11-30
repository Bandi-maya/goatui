"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ShieldIcon } from "../lib/icons";

export interface ModMail {
  id: string;
  community: string;
  subject: string;
  timeLabel: string;
  unread: boolean;
}

const DEFAULT_MAIL: ModMail[] = [
  { id: "m1", community: "r/chennaifoodies", subject: "Re: your appeal on the biryani post", timeLabel: "1h", unread: true },
  { id: "m2", community: "r/Chennai", subject: "Welcome to the mod team", timeLabel: "2d", unread: false },
];

/** Modmail inbox rows: community, subject, unread state. */
export interface ModMailRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onOpen"> {
  mail?: ModMail[];
  onOpen?: (id: string) => void;
}

export const ModMailRow = React.forwardRef<HTMLDivElement, ModMailRowProps>(
  function ModMailRow({ className, mail = DEFAULT_MAIL, onOpen, ...props }, ref) {
    const unread = mail.filter((m) => m.unread).length;
    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center gap-2">
          <ShieldIcon className="h-4 w-4 text-primary" aria-hidden="true" />
          <h4 className="font-serif text-lg text-foreground">Modmail</h4>
          {unread > 0 && (
            <span className="rounded-full bg-destructive/10 px-1.5 py-0.5 text-[10px] font-semibold text-destructive tabular-nums">
              {unread} new
            </span>
          )}
        </div>
        <ul className="mt-3 space-y-1">
          {mail.map((m) => (
            <li key={m.id}>
              <button
                type="button"
                onClick={() => onOpen?.(m.id)}
                className="flex w-full items-center gap-2.5 rounded-md px-2 py-2 text-left transition-colors hover:bg-primary/5"
              >
                <span
                  aria-hidden="true"
                  className={cn("h-1.5 w-1.5 shrink-0 rounded-full", m.unread ? "bg-primary" : "bg-transparent")}
                />
                <span className="min-w-0 flex-1">
                  <span className={cn("block truncate text-sm", m.unread ? "font-semibold text-foreground" : "text-foreground")}>
                    {m.subject}
                  </span>
                  <span className="block text-xs text-muted-foreground">{m.community}</span>
                </span>
                <span className="shrink-0 text-[11px] text-muted-foreground">{m.timeLabel}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    );
  }
);

export default ModMailRow;
