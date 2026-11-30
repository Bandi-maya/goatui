"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PartyNeed {
  id: string;
  item: string;
  claimedBy?: string;
}

/** The class party list: claim what you will bring before it is gone. */
export interface ClassPartyContributionRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onClaim"> {
  partyLabel?: string;
  needs?: PartyNeed[];
  onClaim?: (id: string) => void;
}

const DEFAULT_NEEDS: PartyNeed[] = [
  { id: "juice", item: "Juice boxes, 20", claimedBy: "Sample Parent Rao" },
  { id: "plates", item: "Paper plates and cups" },
  { id: "fruit", item: "Fruit platter, nut-free" },
];

export const ClassPartyContributionRow = React.forwardRef<
  HTMLDivElement,
  ClassPartyContributionRowProps
>(function ClassPartyContributionRow(
  {
    className,
    partyLabel = "Winter class party, Dec 12",
    needs = DEFAULT_NEEDS,
    onClaim,
    ...props
  },
  ref
) {
  const [mine, setMine] = React.useState<string[]>([]);

  const claim = (id: string) => {
    setMine((cur) => (cur.includes(id) ? cur : [...cur, id]));
    onClaim?.(id);
  };

  return (
    <div
      ref={ref}
      className={cn(
        "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
        className
      )}
      {...props}
    >
      <p className="text-sm font-medium text-foreground">Class party list</p>
      <p className="mt-0.5 text-xs tabular-nums text-muted-foreground">{partyLabel}</p>
      <ul className="mt-2 space-y-1.5">
        {needs.map((n) => {
          const takenByOther = Boolean(n.claimedBy);
          const takenByMe = mine.includes(n.id);
          return (
            <li
              key={n.id}
              className="flex items-center justify-between gap-2 text-xs"
            >
              <span
                className={cn(
                  "min-w-0 truncate",
                  takenByOther || takenByMe
                    ? "text-muted-foreground line-through"
                    : "text-foreground"
                )}
              >
                {n.item}
              </span>
              {takenByOther ? (
                <span className="shrink-0 text-muted-foreground">{n.claimedBy}</span>
              ) : (
                <button
                  type="button"
                  onClick={() => claim(n.id)}
                  disabled={takenByMe}
                  className={cn(
                    "shrink-0 rounded-md px-2.5 py-1 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
                    takenByMe
                      ? "bg-success/10 text-success"
                      : "border border-border bg-transparent text-foreground hover:bg-muted"
                  )}
                >
                  {takenByMe ? "You bring it" : "I'll bring it"}
                </button>
              )}
            </li>
          );
        })}
      </ul>
      <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
        {mine.length > 0
          ? `You are bringing ${mine.length} ${mine.length === 1 ? "thing" : "things"}. The room parent sees the list.`
          : "Claim early; nut-free items go fast."}
      </p>
    </div>
  );
});

export default ClassPartyContributionRow;
