"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type StudioWaitState = "waiting" | "offered" | "expired";

export interface StudioWaitRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Class as written. */
  lesson: string;
  /** Place in the queue, from 1. */
  place: number;
  /** People on the list. */
  queueLength: number;
  /** Waiting, offered or expired, set by the studio. */
  state: StudioWaitState;
  /** When the offered spot is held until, as written. */
  holdUntil?: string;
  /** Called when Take spot is pressed on an offered spot. */
  onTake?: () => void;
  /** Called when Pass is pressed on an offered spot. */
  onPass?: () => void;
  /** Called when Leave list is pressed while waiting. */
  onLeave?: () => void;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;
const ORD = (n: number) => { const t = n % 100; if (t >= 11 && t <= 13) return `${n}th`; return `${n}${["th", "st", "nd", "rd"][n % 10 < 4 ? n % 10 : 0]}`; };

/** A class waitlist row. One dot per person on the list with the member's dot ringed, the place in words (3rd of 7), and a state in words with a frame (Waiting, Spot offered until 18:30, Offer ended). An offered spot shows Take spot and Pass buttons, a waiting place shows Leave list. The studio sets the state and nothing is booked here. */
const StudioWaitRow = React.forwardRef<HTMLDivElement, StudioWaitRowProps>(({ lesson, place, queueLength, state, holdUntil, onTake, onPass, onLeave, className, ...props }, ref) => {
  const tone = state === "offered" ? "success" : state === "expired" ? "destructive" : "plain";
  const word = state === "offered" ? `Spot offered${holdUntil ? ` until ${holdUntil}` : ""}` : state === "expired" ? "Offer ended" : "Waiting";
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[tone], className)} {...props}>
      <p className="text-sm font-semibold text-foreground">{lesson}</p>
      <div aria-hidden className="mt-2 flex flex-wrap gap-1">{Array.from({ length: queueLength }, (_, i) => <span key={i} className={cn("block h-3 w-3 rounded-full border-2", i + 1 === place ? "border-primary bg-primary" : i + 1 < place ? "border-foreground bg-foreground" : "border-border bg-card")} />)}</div>
      <p className="mt-2 text-sm text-foreground">{ORD(place)} of {queueLength}</p>
      <p role="status" className="text-xs font-semibold text-foreground">{word}</p>
      {state === "offered" && (onTake || onPass) && <div className="mt-2 flex flex-wrap gap-2">{onTake && <button type="button" onClick={onTake} className="min-h-10 shrink-0 rounded-md border-2 border-primary px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">Take spot</button>}{onPass && <button type="button" onClick={onPass} className="min-h-10 shrink-0 rounded-md border-2 border-primary px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">Pass</button>}</div>}
      {state === "waiting" && onLeave && <button type="button" onClick={onLeave} className="mt-2 min-h-10 shrink-0 rounded-md border-2 border-primary px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">Leave list</button>}
    </div>
  );
});
StudioWaitRow.displayName = "StudioWaitRow";

export { StudioWaitRow };
