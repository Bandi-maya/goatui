"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GameCardBalanceRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Card label, for example Card ending 4821. */
  card: string;
  /** Credits on the card. */
  credits: number;
  /** Credits at or under which it warns. Defaults to 20. */
  lowAt?: number;
  /** Credits one play costs, to show plays left. */
  perPlay?: number;
  /** Called when Top up is pressed. */
  onTopUp?: () => void;
}

/** A game card balance row. Card label, the credits in words (240 credits, Low, 12 credits, No credits), plays left when a play cost is given, and a Top up button. Frames use the plain, warning and destructive tokens. Nothing is charged. */
const GameCardBalanceRow = React.forwardRef<HTMLDivElement, GameCardBalanceRowProps>(({ card, credits, lowAt = 20, perPlay, onTopUp, className, ...props }, ref) => {
  const none = credits <= 0;
  const low = !none && credits <= lowAt;
  const plays = perPlay && perPlay > 0 ? Math.floor(credits / perPlay) : undefined;
  return (
    <div ref={ref} className={cn("flex w-full max-w-md flex-wrap items-center gap-3 rounded-md border-2 bg-card p-3", none ? "border-destructive" : low ? "border-warning" : "border-border", className)} {...props}>
      <div className="min-w-[10rem] flex-1"><p className="break-words text-sm font-semibold text-foreground">{card}</p><p role="status" className="text-xs font-semibold text-foreground">{none ? "No credits" : low ? `Low, ${credits} ${credits === 1 ? "credit" : "credits"}` : `${credits} credits`}</p>{plays !== undefined && <p className="text-xs text-muted-foreground">{plays} {plays === 1 ? "play" : "plays"} left at {perPlay} each</p>}</div>
      {onTopUp && <button type="button" onClick={onTopUp} className="min-h-10 shrink-0 rounded-md border-2 border-primary px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">Top up</button>}
    </div>
  );
});
GameCardBalanceRow.displayName = "GameCardBalanceRow";

export { GameCardBalanceRow };
