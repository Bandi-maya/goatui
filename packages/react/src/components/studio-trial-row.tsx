"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type StudioTrialState = "available" | "booked" | "used" | "expired";

export interface StudioTrialRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Offer as written, for example First class trial. */
  offer: string;
  /** Trial price. Zero reads Free. */
  price: number;
  /** State of the trial, set by the studio. */
  state: StudioTrialState;
  /** Booked class and time as written. */
  booked?: string;
  /** Note, for example Credited to your first pack. */
  note?: string;
  /** Currency symbol. Defaults to $. */
  currency?: string;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;
const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;
const TRIAL: Record<StudioTrialState, { word: string; tone: keyof typeof FRAME }> = {
  available: { word: "Trial available", tone: "plain" },
  booked: { word: "Trial booked", tone: "success" },
  used: { word: "Trial used", tone: "plain" },
  expired: { word: "Trial expired", tone: "destructive" },
};

/** A trial class row. The offer and its price (or Free), the state in words (Trial available, Trial booked, Trial used, Trial expired) with a frame from the plain, success and destructive tokens, the booked class when there is one and a note. The state is set by the studio. */
const StudioTrialRow = React.forwardRef<HTMLDivElement, StudioTrialRowProps>(({ offer, price, state, booked, note, currency = "$", className, ...props }, ref) => {
  const t = TRIAL[state];
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[t.tone], className)} {...props}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3"><p className="text-sm font-semibold text-foreground">{offer}</p><p className="text-sm text-foreground">{price > 0 ? money(price, currency) : "Free"}</p></div>
      {booked && state === "booked" && <p className="text-xs text-muted-foreground">{booked}</p>}
      {note && <p className="text-xs text-muted-foreground">{note}</p>}
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{t.word}</p>
    </div>
  );
});
StudioTrialRow.displayName = "StudioTrialRow";

export { StudioTrialRow };
