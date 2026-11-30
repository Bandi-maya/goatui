"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { BellIcon } from "../lib/icons";

function bandFor(aqi: number): {
  label: string;
  tone: "success" | "warning" | "destructive";
} {
  if (aqi <= 50) return { label: "Good", tone: "success" };
  if (aqi <= 150) return { label: "Sensitive groups take care", tone: "warning" };
  return { label: "Unhealthy", tone: "destructive" };
}

/** Air quality, translated into what it means for an older person's day. */
export interface AirQualityAdvisoryTileProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onToggleAlert"> {
  aqi?: number;
  placeLabel?: string;
  advice?: string;
  guidance?: string[];
  onToggleAlert?: (alert: boolean) => void;
}

export const AirQualityAdvisoryTile = React.forwardRef<
  HTMLDivElement,
  AirQualityAdvisoryTileProps
>(function AirQualityAdvisoryTile(
  {
    className,
    aqi = 152,
    placeLabel = "HSR Layout",
    advice = "Keep Nana indoors this afternoon.",
    guidance = ["Windows closed", "Mask for the evening walk", "Skip the park today"],
    onToggleAlert,
    ...props
  },
  ref
) {
  const [alert, setAlert] = React.useState(false);
  const band = bandFor(aqi);

  return (
    <div
      ref={ref}
      className={cn(
        "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
        className
      )}
      {...props}
    >
      <div className="flex items-center gap-3">
        <div
          className={cn(
            "flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-md",
            band.tone === "success"
              ? "bg-success/10 text-success"
              : band.tone === "warning"
                ? "bg-warning/10 text-warning"
                : "bg-destructive/10 text-destructive"
          )}
        >
          <span className="text-lg font-bold tabular-nums leading-none">{aqi}</span>
          <span className="text-[9px] uppercase tracking-wide">AQI</span>
        </div>
        <div className="min-w-0">
          <p
            className={cn(
              "text-sm font-medium",
              band.tone === "success"
                ? "text-success"
                : band.tone === "warning"
                  ? "text-warning"
                  : "text-destructive"
            )}
          >
            {band.label}
          </p>
          <p className="mt-0.5 truncate text-xs text-muted-foreground">
            {placeLabel} · {advice}
          </p>
        </div>
      </div>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {guidance.map((g) => (
          <span
            key={g}
            className="rounded-full bg-border px-2 py-0.5 text-xs text-muted-foreground"
          >
            {g}
          </span>
        ))}
      </div>
      <button
        type="button"
        aria-pressed={alert}
        onClick={() => {
          const next = !alert;
          setAlert(next);
          onToggleAlert?.(next);
        }}
        className={cn(
          "mt-3 inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors",
          alert ? "border-primary/60 bg-primary/10 text-primary" : "border-border text-foreground"
        )}
      >
        <BellIcon className="h-3 w-3" />
        {alert ? "We'll ping you when it clears" : "Alert me when it clears"}
      </button>
    </div>
  );
});

export default AirQualityAdvisoryTile;
