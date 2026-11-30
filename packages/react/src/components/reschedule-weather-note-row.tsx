"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export type WeatherCall = "go" | "watch" | "move";

export interface RescheduleWeatherNoteRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  forecast?: string;
  call?: WeatherCall;
  note?: string;
  onReschedule?: () => void;
}

const LABEL: Record<WeatherCall, string> = { go: "Going ahead", watch: "Watching", move: "Move the date" };
const TONE: Record<WeatherCall, string> = {
  go: "border-success/40 bg-success/10 text-success",
  watch: "border-warning/40 bg-warning/10 text-warning",
  move: "border-destructive/40 bg-destructive/10 text-destructive",
};

/** Reschedule weather note row: the forecast for an outdoor session and the call, with a reschedule action when it is off. */
export const RescheduleWeatherNoteRow = React.forwardRef<HTMLDivElement, RescheduleWeatherNoteRowProps>(function RescheduleWeatherNoteRow(
  { className, forecast = "Sat 6 Dec: light rain after 4 PM", call = "watch", note = "Morning slots stay dry. Decision at 8 AM on the day.", onReschedule, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{forecast}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", TONE[call])}>{LABEL[call]}</span>
      {call === "move" ? <button type="button" onClick={onReschedule} className={cn("shrink-0 rounded-md border border-border bg-background px-3 py-1 text-xs font-medium text-foreground transition-colors duration-150 ease-out motion-reduce:transition-none", FOCUS_RING)}>Reschedule</button> : null}
    </div>
  );
});
