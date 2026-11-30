"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type WalkCall = "go" | "watch" | "called-off";

export interface WalkWeatherRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Day label, for example Saturday. */
  day: string;
  /** The operator's call. */
  call: WalkCall;
  /** When the call is made or was made, as text. */
  decided?: string;
  /** Reason text from the operator. */
  reason?: string;
  /** What is offered instead, shown when the walk is called off. */
  instead?: string;
}

const CW: Record<WalkCall, string> = { go: "Walk going ahead", watch: "Call at the meeting point", "called-off": "Walk called off" };
const CB: Record<WalkCall, string> = { go: "border-success", watch: "border-warning", "called-off": "border-destructive" };

/** A weather call row. The day, the operator's call in words (Walk going ahead, Call at the meeting point, Walk called off) with a success, warning or destructive frame, when it was decided, the reason and what is offered instead. The call is a prop, nothing is forecast or advised. */
const WalkWeatherRow = React.forwardRef<HTMLDivElement, WalkWeatherRowProps>(({ day, call, decided, reason, instead, className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", CB[call], className)} {...props}>
    <div className="flex flex-wrap items-baseline justify-between gap-x-3"><p className="text-sm font-semibold text-foreground">{day}</p><p role="status" className="text-xs font-semibold text-foreground">{CW[call]}</p></div>
    {decided && <p className="text-xs text-muted-foreground">Decision {decided}</p>}
    {reason && <p className="break-words text-xs text-foreground">{reason}</p>}
    {call === "called-off" && instead && <p className="break-words text-xs font-semibold text-foreground">Instead: {instead}</p>}
  </div>
));
WalkWeatherRow.displayName = "WalkWeatherRow";

export { WalkWeatherRow };
