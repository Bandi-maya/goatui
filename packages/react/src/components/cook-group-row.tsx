"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CookGroupRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Cooking stations in the room. */
  stations: number;
  /** Stations already taken by other bookings. */
  taken: number;
  /** Cooks that share one station, set by the school. Defaults to 2. */
  perStation?: number;
  /** Most cooks one booking can have. Defaults to 8. */
  maxParty?: number;
  /** Controlled party size. */
  party?: number;
  /** Initial party size when uncontrolled. Defaults to 2. */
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

/** A group size row for cooking stations. A grid of the stations (taken ones solid, yours marked, free ones empty), a stepper for the cooks in the party and the stations the party needs written out (4 cooks, 2 stations, 3 stations free after). If the party needs more than are free it says Not enough stations and takes a dashed frame. The counts are props. */
const CookGroupRow = React.forwardRef<HTMLDivElement, CookGroupRowProps>(({ stations, taken, perStation = 2, maxParty = 8, party, defaultParty = 2, onPartyChange, className, ...props }, ref) => {
  const [p, setP] = useCount(party, defaultParty, 1, maxParty, onPartyChange);
  const need = Math.ceil(p / perStation);
  const free = Math.max(stations - taken, 0);
  const short = need > free;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", short ? "border-dashed border-warning" : "border-border", className)} {...props}>
      <div aria-hidden className="flex flex-wrap gap-1">{Array.from({ length: stations }, (_, i) => { const t = i < taken; const m = !t && i < taken + need; return <span key={i} className={cn("flex h-7 w-7 items-center justify-center rounded-md border-2 text-xs font-semibold", t ? "border-foreground bg-foreground text-background" : m ? "border-primary text-foreground" : "border-border text-muted-foreground")}>{m && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}</span>; })}</div>
      <div className="mt-2 flex items-center justify-between gap-2"><p className="text-sm font-semibold text-foreground">Cooks<span className="block text-xs font-normal text-muted-foreground">{perStation} share a station</span></p><div className="flex items-center gap-2"><button type="button" aria-label="Fewer cooks" disabled={p <= 1} onClick={() => setP(p - 1)} className="min-h-10 min-w-10 shrink-0 rounded-md border-2 border-primary text-sm font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">-</button><span aria-hidden className="min-w-[2rem] text-center text-sm font-semibold text-foreground">{p}</span><button type="button" aria-label="More cooks" disabled={p >= maxParty} onClick={() => setP(p + 1)} className="min-h-10 min-w-10 shrink-0 rounded-md border-2 border-primary text-sm font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">+</button></div></div>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{p} {p === 1 ? "cook" : "cooks"}, {need} {need === 1 ? "station" : "stations"}, {short ? "Not enough stations" : `${free - need} free after`}</p>
      <p className="text-xs text-muted-foreground">Ticks mark your stations, solid squares are taken. {free} of {stations} free now.</p>
    </div>
  );
});
CookGroupRow.displayName = "CookGroupRow";

export { CookGroupRow };
