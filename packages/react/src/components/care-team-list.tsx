"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { InitialsAvatar } from "../lib/select-shared";

export interface CareTeamMember {
  id: string;
  name: string;
  role?: string;
  clinic?: string;
  phone?: string;
  email?: string;
  avatarUrl?: string;
  primary?: boolean;
}

export interface CareTeamListProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onSelect"> {
  title?: string;
  members?: CareTeamMember[];
  onMessage?: (id: string) => void;
  messageLabel?: string;
  emptyMessage?: React.ReactNode;
}

/** Care team list: the user's providers with primary badge and message action. */
export const CareTeamList = React.forwardRef<HTMLDivElement, CareTeamListProps>(function CareTeamList(
  { className, title = "Your care team", members = [], onMessage, messageLabel = "Message", emptyMessage = "No providers yet", ...props }, ref
) {
  return (
    <div ref={ref} className={cn("w-full", className)} {...props}>
      <h3 className="mb-3 text-sm font-semibold text-foreground">{title}</h3>
      {members.length === 0 ? (
        <p className="py-6 text-center text-sm text-muted-foreground">{emptyMessage}</p>
      ) : (
        <ul className="divide-y divide-border rounded-xl border border-border bg-card text-card-foreground">
          {members.map((m) => (
            <li key={m.id} className="flex items-center gap-3 p-4">
              {m.avatarUrl ? (
                <img alt="" src={m.avatarUrl} className="size-10 shrink-0 rounded-full bg-muted object-cover" />
              ) : (
                <InitialsAvatar name={m.name} size={40} />
              )}
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-foreground">
                  {m.name}
                  {m.primary && <span className="ms-2 rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary">Primary</span>}
                </p>
                <p className="truncate text-xs text-muted-foreground">{m.role}{m.clinic && ` · ${m.clinic}`}</p>
              </div>
              {m.phone && <a href={`tel:${m.phone}`} className={cn("shrink-0 rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-muted", FOCUS_RING)}>Call</a>}
              {onMessage && (
                <button type="button" onClick={() => onMessage(m.id)} className={cn("min-h-9 shrink-0 rounded-lg bg-primary px-3 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary/90", FOCUS_RING)}>
                  {messageLabel}
                </button>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
});
