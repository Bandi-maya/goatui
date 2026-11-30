"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ListOwner {
  name: string;
  initials: string;
  itemCount: number;
}

/** A list two people build together, with each owner's share. */
export interface CoupleSharedListCardProps extends React.HTMLAttributes<HTMLDivElement> {
  listName?: string;
  owners?: [ListOwner, ListOwner];
}

export const CoupleSharedListCard = React.forwardRef<HTMLDivElement, CoupleSharedListCardProps>(
  function CoupleSharedListCard(
    {
      className,
      listName = "New home wishlist",
      owners = [
        { name: "Meera", initials: "ME", itemCount: 9 },
        { name: "Arjun", initials: "AR", itemCount: 6 },
      ],
      ...props
    },
    ref
  ) {
    const total = owners[0].itemCount + owners[1].itemCount;
    const firstPct = total > 0 ? Math.round((owners[0].itemCount / total) * 100) : 50;

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between gap-2">
          <p className="truncate font-serif text-lg text-foreground">{listName}</p>
          <span className="flex -space-x-2">
            {owners.map((o) => (
              <span
                key={o.initials}
                className="inline-flex h-7 w-7 items-center justify-center rounded-full border-2 border-card bg-primary/10 text-[10px] font-medium text-primary"
              >
                {o.initials}
              </span>
            ))}
          </span>
        </div>
        <div className="mt-3 flex h-2 overflow-hidden rounded-full bg-border" role="img"
          aria-label={`${owners[0].name} added ${owners[0].itemCount}, ${owners[1].name} added ${owners[1].itemCount}`}
        >
          <span className="h-full bg-primary/70" style={{ width: `${firstPct}%` }} />
          <span className="h-full bg-success/70" style={{ width: `${100 - firstPct}%` }} />
        </div>
        <div className="mt-2 flex justify-between text-xs text-muted-foreground">
          {owners.map((o, i) => (
            <span key={o.initials} className="tabular-nums">
              <span className={cn("mr-1 inline-block h-2 w-2 rounded-full", i === 0 ? "bg-primary/70" : "bg-success/70")} />
              {o.name}: {o.itemCount}
            </span>
          ))}
        </div>
        <p className="mt-3 border-t border-dashed border-border pt-2 text-xs text-muted-foreground tabular-nums">
          {total} items together. Both of you can add, only the adder can remove.
        </p>
      </div>
    );
  }
);

export default CoupleSharedListCard;
