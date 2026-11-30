"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HostelEventRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Event name, for example Pasta night. */
  event: string;
  /** Time and place text. */
  when: string;
  /** Other guests going, not counting you. */
  going: number;
  /** Places left. Zero reads Full. Omit for no limit. */
  spotsLeft?: number;
  /** Controlled joined state. */
  joined?: boolean;
  /** Initial joined state when uncontrolled. */
  defaultJoined?: boolean;
  /** Called when joining or leaving. */
  onJoinedChange?: (joined: boolean) => void;
}

const useSwitch = (value: boolean | undefined, def: boolean, on?: (v: boolean) => void) => {
  const [inner, setInner] = React.useState(def);
  const cur = value ?? inner;
  return [cur, () => { const n = !cur; if (value === undefined) setInner(n); on?.(n); }] as const;
};

/** A social event of the night row. The event, when and where, how many are going in words (6 going, You and 5 others going) and a Join button with aria-pressed. A full event disables Join. Controlled or uncontrolled. */
const HostelEventRow = React.forwardRef<HTMLDivElement, HostelEventRowProps>(({ event, when, going, spotsLeft, joined, defaultJoined = false, onJoinedChange, className, ...props }, ref) => {
  const [on, flip] = useSwitch(joined, defaultJoined, onJoinedChange);
  const full = spotsLeft !== undefined && spotsLeft <= 0 && !on;
  const words = on ? (going === 0 ? "You are going" : `You and ${going} ${going === 1 ? "other" : "others"} going`) : `${going} going`;
  return (
    <div ref={ref} className={cn("flex flex-wrap items-center gap-3 w-full max-w-md rounded-md border-2 bg-card p-3", on ? "border-primary" : "border-border", className)} {...props}>
      <div className="min-w-[10rem] flex-1"><p className="break-words text-sm font-semibold text-foreground">{event}</p><p className="break-words text-xs text-muted-foreground">{when}</p><p role="status" className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">{on && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{words}{full ? ", Full" : spotsLeft !== undefined && spotsLeft > 0 ? `, ${spotsLeft} ${spotsLeft === 1 ? "place" : "places"} left` : ""}</p></div>
      <button type="button" aria-pressed={on} disabled={full} onClick={flip} className="min-h-10 shrink-0 rounded-md border-2 border-primary px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">{on ? "Leave" : "Join"}</button>
    </div>
  );
});
HostelEventRow.displayName = "HostelEventRow";

export { HostelEventRow };
