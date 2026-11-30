"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { useControllable } from "../lib/select-shared";

export type RsvpResponse = "going" | "maybe" | "declined";

export interface RsvpCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onRespond"> {
  title?: string;
  when?: string;
  location?: string;
  host?: string;
  counts?: Partial<Record<RsvpResponse, number>>;
  response?: RsvpResponse;
  defaultResponse?: RsvpResponse;
  onRespond?: (response: RsvpResponse) => void;
}

const OPTIONS: { id: RsvpResponse; label: string }[] = [
  { id: "going", label: "Going" },
  { id: "maybe", label: "Maybe" },
  { id: "declined", label: "Can't go" },
];

/** RSVP card: event summary with a segmented Going/Maybe/Can't-go response and attendee counts. */
export const RsvpCard = React.forwardRef<HTMLDivElement, RsvpCardProps>(function RsvpCard(
  { className, title, when, location, host, counts = {}, response, defaultResponse, onRespond, ...props }, ref
) {
  const [resp, setResp] = useControllable<RsvpResponse | undefined>(response, defaultResponse, onRespond ? (v) => { if (v !== undefined) onRespond(v); } : undefined);

  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-xl border border-border bg-card p-5 text-card-foreground", className)} {...props}>
      <h3 className="text-base font-semibold text-foreground break-words">{title}</h3>
      <div className="mt-1 space-y-0.5 text-sm text-muted-foreground">
        {when && <p className="tabular-nums">{when}</p>}
        {location && <p>{location}</p>}
        {host && <p>Hosted by {host}</p>}
      </div>
      <div role="radiogroup" aria-label="Your response" className="mt-4 flex overflow-hidden rounded-lg border border-border">
        {OPTIONS.map((o) => {
          const on = resp === o.id;
          return (
            <button
              key={o.id}
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => setResp(o.id)}
              className={cn(
                "min-h-10 flex-1 text-sm font-medium transition-colors",
                FOCUS_RING,
                on ? "bg-primary text-primary-foreground" : "bg-background text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              {o.label}
            </button>
          );
        })}
      </div>
      {Object.keys(counts).length > 0 && (
        <p className="mt-3 text-xs tabular-nums text-muted-foreground">
          {OPTIONS.filter((o) => counts[o.id] != null).map((o) => `${counts[o.id]} ${o.label.toLowerCase().replace("can't go", "can't go")}`).join(" · ")}
        </p>
      )}
    </div>
  );
});
