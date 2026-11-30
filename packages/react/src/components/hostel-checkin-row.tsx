"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HostelCheckinRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Check in opens, as text. */
  from: string;
  /** Desk closes, as text. */
  until: string;
  /** Late arrival note, for example Use the code sent by email after 22:00. */
  lateNote?: string;
  /** Controlled late arrival flag. */
  late?: boolean;
  /** Initial late arrival flag when uncontrolled. */
  defaultLate?: boolean;
  /** Called when the late arrival flag changes. */
  onLateChange?: (late: boolean) => void;
}

const useSwitch = (value: boolean | undefined, def: boolean, on?: (v: boolean) => void) => {
  const [inner, setInner] = React.useState(def);
  const cur = value ?? inner;
  return [cur, () => { const n = !cur; if (value === undefined) setInner(n); on?.(n); }] as const;
};

/** A check in time and late arrival row. The check in window and a switch for arriving after the desk closes. The state is in words (Arriving in desk hours, Late arrival noted) with a mark and the late note shows while it is on. Controlled or uncontrolled. */
const HostelCheckinRow = React.forwardRef<HTMLDivElement, HostelCheckinRowProps>(({ from, until, lateNote, late, defaultLate = false, onLateChange, className, ...props }, ref) => {
  const [on, flip] = useSwitch(late, defaultLate, onLateChange);
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <button type="button" role="switch" aria-checked={on} onClick={flip} className={cn("flex min-h-10 w-full flex-wrap items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60", on ? "border-primary" : "border-border")}>
        <span><span className="block text-sm font-semibold text-foreground">Check in {from} to {until}</span><span className="block text-xs text-muted-foreground">I will arrive after the desk closes</span><span role="status" className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">{on && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{on ? "Late arrival noted" : "Arriving in desk hours"}</span>{on && lateNote && <span className="block break-words text-xs text-muted-foreground">{lateNote}</span>}</span>
      </button>
    </div>
  );
});
HostelCheckinRow.displayName = "HostelCheckinRow";

export { HostelCheckinRow };
