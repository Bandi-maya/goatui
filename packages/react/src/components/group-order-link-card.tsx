"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GroupMember {
  id: string;
  name: string;
  itemCount: number;
}

const DEFAULT_MEMBERS: GroupMember[] = [
  { id: "m1", name: "You", itemCount: 3 },
  { id: "m2", name: "Ananya", itemCount: 2 },
  { id: "m3", name: "Rohit", itemCount: 1 },
];

/** Shareable group-order link with who has joined and how much they've added. */
export interface GroupOrderLinkCardProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onShare"> {
  restaurant?: string;
  closesAt?: string;
  members?: GroupMember[];
  onShare?: () => void;
  onCheckout?: () => void;
}

export const GroupOrderLinkCard = React.forwardRef<HTMLDivElement, GroupOrderLinkCardProps>(
  function GroupOrderLinkCard(
    {
      className,
      restaurant = "Dakshin House",
      closesAt = "12:45",
      members = DEFAULT_MEMBERS,
      onShare,
      onCheckout,
      ...props
    },
    ref
  ) {
    const totalItems = members.reduce((sum, m) => sum + m.itemCount, 0);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-baseline justify-between gap-2">
          <h4 className="truncate font-serif text-lg text-foreground">Group order</h4>
          <span className="shrink-0 rounded-full bg-warning/10 px-2 py-0.5 text-[10px] font-medium text-warning tabular-nums">
            Closes {closesAt}
          </span>
        </div>
        <p className="mt-0.5 text-xs text-muted-foreground">
          {restaurant} · {members.length} joined · {totalItems} items so far
        </p>
        <div className="mt-3 border-t border-dashed border-border" />
        <ul className="mt-3 space-y-1.5">
          {members.map((m) => (
            <li key={m.id} className="flex items-center justify-between text-sm">
              <span className="inline-flex items-center gap-2 text-foreground">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-[10px] font-semibold text-primary">
                  {m.name.charAt(0)}
                </span>
                {m.name}
              </span>
              <span className="text-xs text-muted-foreground tabular-nums">
                {m.itemCount} item{m.itemCount === 1 ? "" : "s"}
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-3 flex gap-2">
          <button
            type="button"
            onClick={onShare}
            className="flex-1 rounded-md border border-border bg-transparent px-3 py-2 text-xs font-medium text-foreground"
          >
            Share link
          </button>
          <button
            type="button"
            onClick={onCheckout}
            className="flex-1 rounded-md border border-primary bg-primary px-3 py-2 text-xs font-medium text-primary-foreground"
          >
            Checkout for the group
          </button>
        </div>
      </div>
    );
  }
);

export default GroupOrderLinkCard;
