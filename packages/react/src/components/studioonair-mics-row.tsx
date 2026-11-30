"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface StudioonairMicsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Mic channels on the desk. */
  mics: StudioonairMic[];
}

export interface StudioonairMic {
  id: string;
  /** Channel as written. */
  label: string;
  /** Whether the channel is muted. */
  muted: boolean;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A mic channels row. A cell for each channel with a mic mark and the state as a word, solid and live or crossed and muted, and a line in words (Mics 4 channels, 2 live, 2 muted). States are props from the desk, display only. */
const StudioonairMicsRow = React.forwardRef<HTMLDivElement, StudioonairMicsRowProps>(({ mics, className, ...props }, ref) => {
  const live = mics.filter((m) => !m.muted).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul className="grid grid-cols-2 gap-1.5">{mics.map((m) => { const muted = m.muted; return (<li key={m.id} className={cn("flex items-center gap-1.5 rounded-md border-2 px-2 py-1 text-xs font-semibold", muted ? "border-dashed border-border text-foreground" : "border-foreground bg-foreground text-card")}><svg aria-hidden viewBox="0 0 20 24" className="h-4 w-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><rect x="7" y="2" width="6" height="12" rx="3" /><path d="M3 11a7 7 0 0 0 14 0M10 18v4" />{muted ? <path d="M2 2l16 20" /> : null}</svg><span className="flex-1 whitespace-nowrap">{m.label}</span><span className="whitespace-nowrap">{muted ? "muted" : "live"}</span></li>); })}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Mics ${plural(mics.length, "channel")}, ${live} live, ${mics.length - live} muted`}</p>
    </div>
  );
});
StudioonairMicsRow.displayName = "StudioonairMicsRow";

export { StudioonairMicsRow };
