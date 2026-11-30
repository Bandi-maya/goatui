"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Meter, cardShell, pillButton } from "../lib/auto-utils";

export interface ChargingStatusCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "children" | "onToggle"> {
  /** Battery percent, 0 to 100. */
  percent: number;
  state: "charging" | "idle" | "complete";
  /** Charge rate in kW. Shown while charging. */
  power?: number;
  /** Minutes until the target is reached. Shown while charging. */
  minutesLeft?: number;
  /** Charge limit percent, drawn as a marker. */
  limit?: number;
  /** When given, a start or stop button is shown. Called with the requested action. */
  onToggle?: (next: "start" | "stop") => void;
}

const fmt = (m: number) => (m >= 60 ? `${Math.floor(m / 60)} h ${m % 60} min` : `${m} min`);

/** Battery level with the charging state, rate and time left. */
const ChargingStatusCard = React.forwardRef<HTMLDivElement, ChargingStatusCardProps>(({ percent, state, power, minutesLeft, limit, onToggle, className, ...props }, ref) => {
  const detail = state === "charging" ? [power !== undefined ? `${power} kW` : null, minutesLeft !== undefined ? `${fmt(minutesLeft)} left` : null].filter(Boolean).join(" · ") : state === "complete" ? "Charge limit reached" : "Not charging";
  return (
    <div ref={ref} className={cn(cardShell, "max-w-[320px]", className)} {...props}>
      <div className="flex items-baseline justify-between">
        <span className="text-3xl font-bold tabular-nums">{percent}%</span>
        <span role="status" className={cn("text-sm font-semibold capitalize", state === "charging" ? "text-success" : "text-muted-foreground")}>{state}</span>
      </div>
      <div className="relative mt-3">
        <Meter value={percent} max={100} label="Battery level" className="h-3" barClassName={state === "charging" ? "bg-success" : undefined} />
        {limit !== undefined ? <span aria-hidden="true" className="absolute -top-1 h-5 w-0.5 bg-foreground" style={{ left: `${limit}%` }} /> : null}
      </div>
      <p className="mt-2 text-xs text-muted-foreground">{detail}{limit !== undefined ? ` · limit ${limit}%` : ""}</p>
      {onToggle ? (
        <button type="button" onClick={() => onToggle(state === "charging" ? "stop" : "start")} className={cn(pillButton, "mt-3 w-full bg-secondary text-secondary-foreground")}>
          {state === "charging" ? "Stop charging" : "Start charging"}
        </button>
      ) : null}
    </div>
  );
});
ChargingStatusCard.displayName = "ChargingStatusCard";

export { ChargingStatusCard };
