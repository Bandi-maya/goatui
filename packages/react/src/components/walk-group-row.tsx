"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface WalkGroupRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Guide name. */
  guide: string;
  /** Guide detail text, for example Mountain leader, 12 years guiding. */
  guideNote?: string;
  /** Walkers already booked, not counting your party. */
  booked: number;
  /** Largest group size. */
  maxGroup: number;
  /** Walkers per guide, for the ratio text. */
  perGuide: number;
  /** Controlled size of your party. */
  party?: number;
  /** Initial size of your party when uncontrolled. Defaults to 1. */
  defaultParty?: number;
  /** Called with the party size. */
  onPartyChange?: (party: number) => void;
}

const useCount = (value: number | undefined, def: number, min: number, max: number, on?: (n: number) => void) => {
  const [inner, setInner] = React.useState(def);
  const cur = value ?? inner;
  const set = (n: number) => { const c = Math.min(max, Math.max(min, n)); if (value === undefined) setInner(c); on?.(c); };
  return [cur, set] as const;
};

/** A group size and guide row. The guide with a note and the walkers per guide, a stepper for your party that stops at the places left, and the group written out (Group of 9 of 12, 3 places left). Counts are props. */
const WalkGroupRow = React.forwardRef<HTMLDivElement, WalkGroupRowProps>(({ guide, guideNote, booked, maxGroup, perGuide, party, defaultParty = 1, onPartyChange, className, ...props }, ref) => {
  const room = Math.max(maxGroup - booked, 0);
  const [n, set] = useCount(party, defaultParty, Math.min(1, room), room, onPartyChange);
  const left = room - n;
  return (
    <div ref={ref} className={cn("flex flex-wrap items-center gap-3 w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div className="min-w-[10rem] flex-1"><p className="break-words text-sm font-semibold text-foreground">Guide: {guide}</p>{guideNote && <p className="break-words text-xs text-muted-foreground">{guideNote}</p>}<p className="text-xs text-muted-foreground">Up to {perGuide} walkers per guide</p><p role="status" className="text-xs font-semibold text-foreground">{room === 0 ? "Group full" : `Group of ${booked + n} of ${maxGroup}, ${left === 0 ? "no places left" : `${left} ${left === 1 ? "place" : "places"} left`}`}</p></div>
      <div className="flex items-center gap-2"><button type="button" aria-label="Fewer walkers" disabled={n <= 1} onClick={() => set(n - 1)} className="min-h-10 min-w-10 shrink-0 rounded-md border-2 border-primary text-sm font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">-</button><span aria-hidden className="min-w-[1.5rem] text-center text-sm font-semibold text-foreground">{n}</span><button type="button" aria-label="More walkers" disabled={n >= room} onClick={() => set(n + 1)} className="min-h-10 min-w-10 shrink-0 rounded-md border-2 border-primary text-sm font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">+</button></div>
    </div>
  );
});
WalkGroupRow.displayName = "WalkGroupRow";

export { WalkGroupRow };
