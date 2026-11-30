"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FollowRequest {
  id: string;
  name: string;
  handle: string;
  mutualLabel?: string;
}

export interface FollowRequestCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onResolve"> {
  requests?: FollowRequest[];
  onResolve?: (id: FollowRequest["id"], approved: boolean) => void;
}

const DEFAULT_REQUESTS: FollowRequest[] = [
  { id: "fr-1", name: "Ananya Rao", handle: "@ananya.builds", mutualLabel: "6 mutual followers" },
  { id: "fr-2", name: "Vikram Shetty", handle: "@vik.shetty", mutualLabel: "Followed by Kiran" },
];

function initials(name: string) {
  return name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

const FollowRequestCard = React.forwardRef<HTMLDivElement, FollowRequestCardProps>(
  ({ className, requests = DEFAULT_REQUESTS, onResolve, ...props }, ref) => {
    const [resolved, setResolved] = React.useState<Record<string, boolean>>({});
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
        <h3 className="font-serif text-lg text-foreground">Follow requests</h3>
        <ul className="mt-2 space-y-2.5">
          {requests.map((r) => {
            const state = resolved[r.id];
            return (
              <li key={r.id} className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                  {initials(r.name)}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium text-foreground">{r.name}</span>
                  <span className="block truncate text-[11px] text-muted-foreground">
                    {r.handle}
                    {r.mutualLabel ? ` - ${r.mutualLabel}` : ""}
                  </span>
                </span>
                {state === undefined ? (
                  <span className="flex shrink-0 gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setResolved({ ...resolved, [r.id]: true });
                        onResolve?.(r.id, true);
                      }}
                      className="rounded-md bg-primary px-2.5 py-1 text-[11px] font-medium text-primary-foreground transition-opacity hover:opacity-90"
                    >
                      Approve
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setResolved({ ...resolved, [r.id]: false });
                        onResolve?.(r.id, false);
                      }}
                      className="rounded-md border border-border px-2.5 py-1 text-[11px] font-medium text-foreground transition-colors hover:bg-muted"
                    >
                      Decline
                    </button>
                  </span>
                ) : (
                  <span
                    role="status"
                    className={cn(
                      "shrink-0 rounded-full px-2 py-0.5 text-[11px] font-medium",
                      state ? "bg-success/10 text-success" : "bg-muted text-muted-foreground"
                    )}
                  >
                    {state ? "Approved" : "Declined"}
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    );
  }
);
FollowRequestCard.displayName = "FollowRequestCard";

export { FollowRequestCard };
