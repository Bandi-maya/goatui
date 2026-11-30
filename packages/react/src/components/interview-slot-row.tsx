"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { smallBtn } from "../lib/status-kit";

export type SlotState = "open" | "held" | "booked" | "unavailable";
export interface InterviewSlotRowProps {
  /** For example "Tue 10:00 to 10:45". */
  time: string;
  interviewer: string;
  kind?: string;
  state?: SlotState;
  onBook?: () => void;
  onRelease?: () => void;
  className?: string;
}

const words: Record<SlotState, string> = { open: "Open", held: "Held", booked: "Booked", unavailable: "Unavailable" };

/** One interview time. Open slots can be booked, booked ones released; state is always written. */
function InterviewSlotRow({ time, interviewer, kind, state = "open", onBook, onRelease, className }: InterviewSlotRowProps) {
  const [st, setSt] = React.useState(state);
  React.useEffect(() => setSt(state), [state]);
  return (
    <div className={cn("flex flex-wrap items-center gap-3 rounded-2xl border border-border bg-card p-3 text-card-foreground", st === "unavailable" && "opacity-60", className)}>
      <div className="min-w-40 flex-1"><p className="text-sm font-medium text-foreground">{time}</p><p className="text-xs text-muted-foreground">{interviewer}{kind ? `, ${kind}` : ""}</p></div>
      <p role="status" className={cn("text-sm font-medium", st === "booked" ? "text-success" : st === "held" ? "text-warning" : "text-muted-foreground")}>{words[st]}</p>
      {st === "open" && <button type="button" aria-label={`Book ${time} with ${interviewer}`} className={cn(smallBtn, "bg-primary text-primary-foreground hover:bg-primary")} onClick={() => { setSt("booked"); onBook?.(); }}>Book</button>}
      {st === "booked" && <button type="button" aria-label={`Release ${time} with ${interviewer}`} className={cn(smallBtn, "border border-border")} onClick={() => { setSt("open"); onRelease?.(); }}>Release</button>}
    </div>
  );
}

export { InterviewSlotRow };
