"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ClockIcon, TrashIcon } from "../lib/icons";

export interface GuestAccess {
  id: string;
  name: string;
  email: string;
  resource: string;
  expires: string;
  expired?: boolean;
}

export interface GuestAccessCardProps extends React.HTMLAttributes<HTMLDivElement> {
  guests?: GuestAccess[];
  title?: string;
  onRevoke?: (id: GuestAccess["id"]) => void;
  onExtend?: (id: GuestAccess["id"]) => void;
}

const DEFAULT_GUESTS: GuestAccess[] = [
  { id: "g-1", name: "Priya Nair", email: "priya@partner.example", resource: "Q4 launch deck", expires: "in 5 days" },
  { id: "g-2", name: "Tom Aldis", email: "tom@agency.example", resource: "Brand assets", expires: "in 12 days" },
  { id: "g-3", name: "Sara Iyer", email: "sara@client.example", resource: "Invoices", expires: "expired", expired: true },
];

function initials(name: string) {
  return name.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();
}

const GuestAccessCard = React.forwardRef<HTMLDivElement, GuestAccessCardProps>(
  ({ className, guests = DEFAULT_GUESTS, title = "Guest access", onRevoke, onExtend, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-5",
        "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
        className
      )}
      {...props}
    >
      <div className="flex items-center justify-between gap-2">
        <h3 className="font-serif text-lg text-foreground">{title}</h3>
        <span className="text-[11px] tabular-nums text-muted-foreground">
          {guests.filter((g) => !g.expired).length} active
        </span>
      </div>
      <p className="mt-1 text-xs text-muted-foreground">
        People outside the workspace with time-boxed access.
      </p>
      <ul className="mt-3 space-y-2">
        {guests.map((g) => (
          <li
            key={g.id}
            className={cn("flex items-center gap-3 rounded-md border border-border p-2.5", g.expired && "opacity-60")}
          >
            <span
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-muted text-[10px] font-semibold text-muted-foreground"
              aria-hidden
            >
              {initials(g.name)}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm text-foreground">
                {g.name} <span className="text-muted-foreground">· {g.resource}</span>
              </span>
              <span className="block truncate text-[11px] text-muted-foreground">{g.email}</span>
            </span>
            {g.expired ? (
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-destructive/10 px-2 py-0.5 text-[11px] font-medium text-destructive">
                <ClockIcon className="h-3 w-3" aria-hidden />
                Expired
              </span>
            ) : (
              <>
                <span className="hidden shrink-0 items-center gap-1 text-[11px] tabular-nums text-muted-foreground sm:inline-flex">
                  <ClockIcon className="h-3 w-3" aria-hidden />
                  {g.expires}
                </span>
                <button
                  type="button"
                  onClick={() => onExtend?.(g.id)}
                  className="shrink-0 rounded-md border border-border px-2 py-1 text-[11px] font-medium text-foreground transition-colors hover:bg-muted"
                >
                  Extend
                </button>
              </>
            )}
            <button
              type="button"
              onClick={() => onRevoke?.(g.id)}
              aria-label={`Revoke access for ${g.name}`}
              className="shrink-0 rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
            >
              <TrashIcon className="h-3.5 w-3.5" aria-hidden />
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
);
GuestAccessCard.displayName = "GuestAccessCard";

export { GuestAccessCard };
