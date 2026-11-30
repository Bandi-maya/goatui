"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { PvMapPin } from "./privacy-shared";

export interface LocationMode {
  id: string;
  label: string;
  description?: string;
}

export interface LocationSharingCardProps {
  modes?: LocationMode[];
  value?: string;
  defaultValue?: string;
  onChange?: (id: string) => void;
  className?: string;
}

const DEFAULT_MODES: LocationMode[] = [
  { id: "off", label: "Off", description: "Never share your location" },
  { id: "while-using", label: "While using", description: "Only when the app is open" },
  { id: "precise", label: "Precise", description: "Exact pin for delivery and pickup" },
];

const LocationSharingCard = React.forwardRef<HTMLDivElement, LocationSharingCardProps>(
  ({ modes = DEFAULT_MODES, value, defaultValue = "while-using", onChange, className }, ref) => {
    const [inner, setInner] = React.useState(defaultValue);
    const current = value ?? inner;
    const choose = (id: string) => {
      if (value === undefined) setInner(id);
      onChange?.(id);
    };

    return (
      <div ref={ref} className={cn("rounded-xl border border-border bg-card p-4", className)}>
        <div className="flex items-center gap-2">
          <span className="text-muted-foreground"><PvMapPin /></span>
          <h3 className="text-sm font-semibold text-foreground">Location sharing</h3>
        </div>
        <div role="radiogroup" aria-label="Location sharing mode" className="mt-3 flex flex-col gap-1.5">
          {modes.map((m) => {
            const on = m.id === current;
            return (
              <button
                key={m.id}
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => choose(m.id)}
                className={cn(
                  "flex items-start gap-3 rounded-lg border px-3 py-2.5 text-left transition-colors",
                  on ? "border-primary bg-primary/5" : "border-border hover:bg-accent/50",
                )}
              >
                <span
                  aria-hidden
                  className={cn(
                    "mt-1 h-3.5 w-3.5 shrink-0 rounded-full border-2",
                    on ? "border-primary bg-primary" : "border-muted-foreground/40",
                  )}
                />
                <span>
                  <span className="block text-sm font-medium text-foreground">{m.label}</span>
                  {m.description ? <span className="block text-[11px] text-muted-foreground">{m.description}</span> : null}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    );
  },
);
LocationSharingCard.displayName = "LocationSharingCard";
export { LocationSharingCard };
