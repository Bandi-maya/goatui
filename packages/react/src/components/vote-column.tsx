"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type VoteDirection = "up" | "down" | null;

export interface VoteColumnProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Score without the viewer's own vote. */
  count: number;
  value?: VoteDirection;
  defaultValue?: VoteDirection;
  /** Noun for labels, for example question or answer. */
  noun?: string;
  disabled?: boolean;
  onValueChange?: (value: VoteDirection) => void;
}

const focus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/** A vertical vote control with an up arrow, the score and a down arrow. The chosen arrow is filled and pressed, and pressing it again clears the vote. The score includes the viewer's vote. */
const VoteColumn = React.forwardRef<HTMLDivElement, VoteColumnProps>(({ count, value, defaultValue = null, noun = "post", disabled, onValueChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState<VoteDirection>(defaultValue), cur = value === undefined ? inner : value;
  const set = (v: "up" | "down") => { const n = cur === v ? null : v; setInner(n); onValueChange?.(n); };
  const score = count + (cur === "up" ? 1 : cur === "down" ? -1 : 0);
  const arrow = (v: "up" | "down") => (
    <button key={v} type="button" disabled={disabled} aria-pressed={cur === v} aria-label={v === "up" ? `Upvote this ${noun}` : `Downvote this ${noun}`} onClick={() => set(v)} className={cn("flex h-9 w-9 items-center justify-center rounded-md border-2 active:scale-[0.94] disabled:opacity-50", cur === v ? "border-foreground bg-foreground text-background" : "border-border text-foreground", focus)}>
      <svg viewBox="0 0 20 20" aria-hidden className={cn("h-5 w-5", v === "down" && "rotate-180")} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12.5l6-6 6 6" /></svg>
    </button>
  );
  return (
    <div ref={ref} role="group" aria-label={`Votes for this ${noun}`} className={cn("inline-flex w-12 flex-col items-center gap-1", className)} {...props}>
      {arrow("up")}
      <span aria-live="polite" className="text-base font-semibold tabular-nums text-foreground">{score}<span className="sr-only"> votes</span></span>
      {arrow("down")}
    </div>
  );
});
VoteColumn.displayName = "VoteColumn";

export { VoteColumn };
