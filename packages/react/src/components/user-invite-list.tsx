"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { RefreshIcon, XIcon } from "../lib/icons";

export interface PendingInvite {
  id: string;
  email: string;
  role: string;
  sentAgo: string;
}

export interface UserInviteListProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  invites?: PendingInvite[];
  title?: string;
  subtitle?: string;
  onResend?: (id: PendingInvite["id"]) => void;
  onChange?: (invites: PendingInvite[]) => void;
}

const DEFAULT_INVITES: PendingInvite[] = [
  { id: "i1", email: "ravi@northwind.co", role: "Editor", sentAgo: "2h ago" },
  { id: "i2", email: "ana@northwind.co", role: "Viewer", sentAgo: "1d ago" },
  { id: "i3", email: "sam@studio-k.in", role: "Admin", sentAgo: "3d ago" },
];

const UserInviteList = React.forwardRef<HTMLDivElement, UserInviteListProps>(
  (
    { className, invites: invitesProp, title = "Invites", subtitle = "Pending", onResend, onChange, ...props },
    ref
  ) => {
    const [inner, setInner] = React.useState<PendingInvite[]>(DEFAULT_INVITES);
    const invites = invitesProp ?? inner;

    const revoke = (id: string) => {
      const next = invites.filter((i) => i.id !== id);
      if (invitesProp === undefined) setInner(next);
      onChange?.(next);
    };

    return (
      <div
        ref={ref}
        className={cn(
          "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-5",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="mb-2 flex items-baseline justify-between gap-2">
          <h3 className="font-serif text-lg text-foreground">{title}</h3>
          <p className="text-xs text-muted-foreground">
            {invites.length} {subtitle.toLowerCase()}
          </p>
        </div>
        <ul className="divide-y divide-dashed divide-border">
          {invites.map((i) => (
            <li key={i.id} className="flex min-h-11 items-center gap-2 py-2">
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm text-foreground">{i.email}</p>
                <p className="text-xs text-muted-foreground">
                  {i.role} · sent {i.sentAgo}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onResend?.(i.id)}
                className="flex min-h-11 items-center gap-1 rounded px-2 text-xs text-muted-foreground transition-colors duration-150 hover:bg-muted hover:text-foreground"
              >
                <RefreshIcon className="h-3.5 w-3.5" />
                Resend
              </button>
              <button
                type="button"
                aria-label={`Revoke invite for ${i.email}`}
                onClick={() => revoke(i.id)}
                className="grid h-11 w-11 place-items-center rounded text-muted-foreground transition-colors duration-150 hover:bg-destructive/10 hover:text-destructive"
              >
                <XIcon className="h-4 w-4" />
              </button>
            </li>
          ))}
          {invites.length === 0 && (
            <li className="py-4 text-center text-sm text-muted-foreground">No pending invites</li>
          )}
        </ul>
      </div>
    );
  }
);
UserInviteList.displayName = "UserInviteList";

export { UserInviteList };
