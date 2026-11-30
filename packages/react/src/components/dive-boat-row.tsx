"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DiveBoatRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Boat name. */
  boat: string;
  /** Departure time text. */
  departs: string;
  /** Dock or pier text. */
  dock: string;
  /** Briefing time text. */
  briefing: string;
  /** Briefing place text, for example Dive shop upstairs. */
  briefingPlace?: string;
  /** Controlled noted state. */
  noted?: boolean;
  /** Initial noted state when uncontrolled. */
  defaultNoted?: boolean;
  /** Called when the briefing is noted or cleared. */
  onNotedChange?: (noted: boolean) => void;
}

const useSwitch = (value: boolean | undefined, def: boolean, on?: (v: boolean) => void) => {
  const [inner, setInner] = React.useState(def);
  const cur = value ?? inner;
  return [cur, () => { const n = !cur; if (value === undefined) setInner(n); on?.(n); }] as const;
};

/** A boat departure and briefing row. The boat, the departure time and dock, the briefing time and place, and a switch to note the briefing. Written out as Briefing noted for 07:30 or Briefing not noted. Times and places are props, nothing is worked out. */
const DiveBoatRow = React.forwardRef<HTMLDivElement, DiveBoatRowProps>(({ boat, departs, dock, briefing, briefingPlace, noted, defaultNoted = false, onNotedChange, className, ...props }, ref) => {
  const [on, flip] = useSwitch(noted, defaultNoted, onNotedChange);
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <div className="mb-1 flex flex-wrap items-baseline justify-between gap-x-3"><p className="break-words text-sm font-semibold text-foreground">{boat}</p><p className="text-xs font-semibold text-foreground">Departs {departs}</p></div>
      <p className="mb-2 break-words text-xs text-muted-foreground">{dock}</p>
      <button type="button" role="switch" aria-checked={on} onClick={flip} className={cn("flex min-h-10 w-full flex-wrap items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60", on ? "border-primary" : "border-border")}>
        <span><span className="block text-sm font-semibold text-foreground">Briefing {briefing}</span>{briefingPlace && <span className="block break-words text-xs text-muted-foreground">{briefingPlace}</span>}<span role="status" className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">{on && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{on ? `Briefing noted for ${briefing}` : "Briefing not noted"}</span></span>
      </button>
    </div>
  );
});
DiveBoatRow.displayName = "DiveBoatRow";

export { DiveBoatRow };
