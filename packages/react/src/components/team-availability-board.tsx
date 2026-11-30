"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Initials } from "../lib/initials";
import { useControllable } from "../lib/use-controllable";

export type Availability = "available" | "busy" | "away" | "off";

export interface TeamMember {
  id: string;
  name: string;
  role?: string;
  status: Availability;
  /** Short note, for example "Back at 2:00". */
  note?: string;
}

export interface TeamAvailabilityBoardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  members: readonly TeamMember[];
  /** Status filter. "all" shows everyone. */
  filter?: Availability | "all";
  defaultFilter?: Availability | "all";
  onFilterChange?: (f: Availability | "all") => void;
  onMemberSelect?: (id: string) => void;
}

const WORD: Record<Availability, string> = { available: "Available", busy: "Busy", away: "Away", off: "Off" };
const DOT: Record<Availability, string> = { available: "bg-primary", busy: "bg-destructive", away: "bg-muted-foreground", off: "bg-border" };

/** Who is around. Count chips filter by status, and each card shows a status dot and a note. */
const TeamAvailabilityBoard = React.forwardRef<HTMLDivElement, TeamAvailabilityBoardProps>(({ members, filter, defaultFilter = "all", onFilterChange, onMemberSelect, className, ...props }, ref) => {
  const [f, setF] = useControllable<Availability | "all">(filter, defaultFilter, onFilterChange);
  const shown = f === "all" ? members : members.filter((m) => m.status === f);
  const count = (s: Availability) => members.filter((m) => m.status === s).length;
  const chip = (id: Availability | "all", label: string, n: number) => (
    <button key={id} type="button" aria-pressed={f === id} onClick={() => setF(id)} className={cn("h-9 rounded-md border px-3 text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", f === id ? "border-primary bg-primary text-primary-foreground" : "border-border text-foreground hover:bg-muted")}>{label} <span className="tabular-nums opacity-70">{n}</span></button>
  );
  return (
    <div ref={ref} className={cn("flex flex-col gap-3", className)} {...props}>
      <div className="flex flex-wrap gap-2">{chip("all", "All", members.length)}{(Object.keys(WORD) as Availability[]).map((s) => chip(s, WORD[s], count(s)))}</div>
      <ul className="grid gap-2 sm:grid-cols-2">
        {shown.map((m) => (
          <li key={m.id}>
            <button type="button" onClick={() => onMemberSelect?.(m.id)} className="flex min-h-14 w-full items-center gap-3 rounded-md border border-border bg-card px-3 py-2 text-left hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              <span className="relative"><Initials name={m.name} size={36} /><span role="img" aria-label={WORD[m.status]} className={cn("absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-card", DOT[m.status])} /></span>
              <span className="min-w-0"><span className="block truncate text-sm font-medium text-foreground">{m.name}</span><span className="block truncate text-xs text-muted-foreground">{m.note ?? m.role ?? WORD[m.status]}</span></span>
            </button>
          </li>
        ))}
        {shown.length === 0 && <li className="col-span-full rounded-md border border-dashed border-border p-4 text-center text-sm text-muted-foreground">No one is {f}</li>}
      </ul>
    </div>
  );
});
TeamAvailabilityBoard.displayName = "TeamAvailabilityBoard";

export { TeamAvailabilityBoard };
