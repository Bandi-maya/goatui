"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type CrumbDeckState = "empty" | "baking" | "resting";

export interface CrumbDeck {
  id: string;
  /** Deck as written, for example Deck 1. */
  name: string;
  /** Empty, baking or resting. */
  state: CrumbDeckState;
  /** What is in the deck, as written. */
  item?: string;
  /** Minutes left while baking. */
  minutesLeft?: number;
}

export interface CrumbOvenRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Decks of the oven. */
  decks: CrumbDeck[];
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;
const WORD: Record<CrumbDeckState, string> = { empty: "Empty", baking: "Baking", resting: "Cooling" };

/** An oven decks row. Each deck with a small shape (open for empty, solid for baking, dashed for cooling), the state in words, the item and the minutes left while baking. A line counts the empty decks (1 of 3 decks empty). States come from the bakery as props, nothing is controlled. */
const CrumbOvenRow = React.forwardRef<HTMLDivElement, CrumbOvenRowProps>(({ decks, className, ...props }, ref) => {
  const empty = decks.filter((d) => d.state === "empty").length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul className="flex flex-col gap-1">
        {decks.map((d) => (
          <li key={d.id} className="flex items-center justify-between gap-2 rounded-md border-2 border-border px-2 py-1 text-xs text-foreground"><span className="flex items-center gap-2"><span aria-hidden className={cn("block h-3 w-3 shrink-0 rounded-md border-2 border-foreground", d.state === "baking" ? "bg-foreground" : d.state === "resting" ? "border-dashed bg-card" : "bg-card")} /><span><span className="block text-sm font-semibold">{d.name}</span>{d.item && <span className="text-muted-foreground">{d.item}</span>}</span></span><span className="shrink-0 font-semibold">{WORD[d.state]}{d.state === "baking" && d.minutesLeft !== undefined ? `, ${d.minutesLeft} min left` : ""}</span></li>
        ))}
      </ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{empty} of {plural(decks.length, "deck")} empty</p>
    </div>
  );
});
CrumbOvenRow.displayName = "CrumbOvenRow";

export { CrumbOvenRow };
