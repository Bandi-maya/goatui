"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { focusRing, useControllable } from "../lib/event-utils";

export interface WaitlistJoinCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "children" | "onChange"> {
  event: string;
  /** Place in line, shown once joined. */
  position?: number;
  joined?: boolean;
  defaultJoined?: boolean;
  onJoinedChange?: (joined: boolean) => void;
}

/** A sold out event offers a waitlist. After joining it says so and shows the place in line. */
const WaitlistJoinCard = React.forwardRef<HTMLDivElement, WaitlistJoinCardProps>(({ event, position, joined, defaultJoined = false, onJoinedChange, className, ...props }, ref) => {
  const [on, setOn] = useControllable(joined, defaultJoined, onJoinedChange);
  return (
    <div ref={ref} className={cn("w-full max-w-[380px] rounded-2xl border border-border bg-card p-4 text-card-foreground", className)} {...props}>
      <p className="font-semibold">{event} is sold out</p>
      <p role="status" className="mt-1 text-sm text-muted-foreground">{on ? `You are on the waitlist${position ? `, number ${position} in line` : ""}. We will tell you if tickets open up.` : "Join the waitlist and we will tell you if tickets open up."}</p>
      <button type="button" onClick={() => setOn(!on)} className={cn("mt-3 min-h-11 rounded-full px-4 text-sm font-semibold", on ? "bg-secondary text-secondary-foreground" : "bg-primary text-primary-foreground", focusRing)}>{on ? "Leave waitlist" : "Join waitlist"}</button>
    </div>
  );
});
WaitlistJoinCard.displayName = "WaitlistJoinCard";

export { WaitlistJoinCard };
