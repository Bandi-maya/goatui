"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type RsvpAnswer = "yes" | "maybe" | "no";

export interface GuestRsvpRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue" | "title"> {
  /** Guest or household name. */
  guest: string;
  /** People in the party. */
  party: number;
  value?: RsvpAnswer;
  defaultValue?: RsvpAnswer;
  onValueChange?: (answer: RsvpAnswer) => void;
}

const O: { id: RsvpAnswer; label: string }[] = [{ id: "yes", label: "Coming" }, { id: "maybe", label: "Maybe" }, { id: "no", label: "Can't come" }];

/** A guest RSVP row. The guest and party size, and three radio buttons (Coming, Maybe, Can't come). The chosen one is solid with a tick. A line counts the seats this answer holds. */
const GuestRsvpRow = React.forwardRef<HTMLDivElement, GuestRsvpRowProps>(({ guest, party, value, defaultValue, onValueChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState<RsvpAnswer | undefined>(defaultValue);
  const v = value ?? inner;
  const pick = (a: RsvpAnswer) => { if (value === undefined) setInner(a); onValueChange?.(a); };
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card p-3", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <p className="text-sm font-semibold text-foreground">{guest}</p>
        <p className="text-xs tabular-nums text-muted-foreground">{party} {party === 1 ? "guest" : "guests"}</p>
      </div>
      <div role="radiogroup" aria-label={`RSVP for ${guest}`} className="mt-2 grid grid-cols-3 gap-1.5">
        {O.map((o) => { const on = v === o.id; return (
          <button key={o.id} type="button" role="radio" aria-checked={on} onClick={() => pick(o.id)} className={cn("flex min-h-10 items-center justify-center gap-1 whitespace-nowrap rounded-md border-2 px-1 text-xs font-semibold transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2", on ? "border-foreground bg-foreground text-background" : o.id === "maybe" ? "border-dashed border-border text-foreground hover:bg-muted" : "border-border text-foreground hover:bg-muted")}>{on && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{o.label}</button>
        ); })}
      </div>
      <p role="status" className="mt-2 text-xs text-muted-foreground">{v === "yes" ? `${party} ${party === 1 ? "seat" : "seats"} held` : v === "maybe" ? `${party} ${party === 1 ? "seat" : "seats"} held until they confirm` : v === "no" ? "No seats held" : "No answer yet"}</p>
    </div>
  );
});
GuestRsvpRow.displayName = "GuestRsvpRow";

export { GuestRsvpRow };
