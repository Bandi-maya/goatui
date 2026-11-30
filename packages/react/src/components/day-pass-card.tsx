"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type DayPassState = "valid" | "used" | "expired";

export interface DayPassCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  site: string;
  /** Day text. */
  date: string;
  /** Access code shown as text. */
  code: string;
  state: DayPassState;
  /** Price text. */
  price?: string;
  /** Short inclusions such as Desk, Coffee, Wi-Fi. */
  includes?: readonly string[];
  onUse?: () => void;
}

const WORD: Record<DayPassState, string> = { valid: "Valid today", used: "Used", expired: "Expired" };

/** A coworking day pass. Site and date, the access code in large spaced characters, what is included, and the state in words with a stamp border: heavy when valid, dashed when used or expired. */
const DayPassCard = React.forwardRef<HTMLDivElement, DayPassCardProps>(({ site, date, code, state, price, includes = [], onUse, className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full max-w-xs rounded-md bg-card", state === "valid" ? "border-2 border-foreground" : "border-2 border-dashed border-border", className)} {...props}>
    <div className="flex items-baseline justify-between gap-2 p-3 pb-2"><p className="text-sm font-semibold text-foreground">{site}</p><p className="text-xs text-muted-foreground">{date}</p></div>
    <div className="border-y-2 border-dashed border-border px-3 py-3 text-center"><p className="text-xs text-muted-foreground">Access code</p><p aria-label={`Code ${code.split("").join(" ")}`} className={cn("text-3xl font-semibold tabular-nums tracking-[0.3em]", state === "valid" ? "text-foreground" : "text-muted-foreground line-through")}>{code}</p></div>
    <div className="p-3 pt-2">
      <div className="flex items-baseline justify-between gap-2"><p className="text-sm font-semibold text-foreground">{WORD[state]}</p>{price && <p className="text-sm tabular-nums text-foreground">{price}</p>}</div>
      {includes.length > 0 && <p className="mt-1 text-xs text-muted-foreground">Includes {includes.join(", ")}.</p>}
      {state === "valid" && onUse && <button type="button" onClick={onUse} className="mt-2 min-h-10 w-full rounded-md border-2 border-foreground bg-foreground px-3 text-sm font-semibold text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">Check in with pass</button>}
    </div>
  </div>
));
DayPassCard.displayName = "DayPassCard";

export { DayPassCard };
