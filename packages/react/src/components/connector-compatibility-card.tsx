"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon, XIcon } from "../lib/icons";

/** Will this charger fit this car: car plug on one side, charger plugs on the other. */
export interface ConnectorCompatibilityCardProps extends React.HTMLAttributes<HTMLDivElement> {
  carName?: string;
  carPlug?: string;
  chargerName?: string;
  chargerPlugs?: string[];
  adapterNote?: string;
}

export const ConnectorCompatibilityCard = React.forwardRef<
  HTMLDivElement,
  ConnectorCompatibilityCardProps
>(function ConnectorCompatibilityCard(
  {
    className,
    carName = "Sample EV Cross",
    carPlug = "CCS2",
    chargerName = "SampleCharge hub, ORR",
    chargerPlugs = ["CCS2", "Type 2", "CHAdeMO"],
    adapterNote = "No adapter needed",
    ...props
  },
  ref
) {
  const compatible = chargerPlugs.includes(carPlug);

  return (
    <div
      ref={ref}
      className={cn(
        "rounded-md border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
        compatible ? "border-success/40" : "border-destructive/50",
        className
      )}
      {...props}
    >
      <div className="flex items-center gap-2">
        <span className="rounded-md bg-primary/10 px-2 py-1 text-xs font-semibold text-primary">
          {carPlug}
        </span>
        <span className="text-xs text-muted-foreground">on your {carName}</span>
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-1.5">
        {chargerPlugs.map((plug) => {
          const match = plug === carPlug;
          return (
            <span
              key={plug}
              className={cn(
                "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-xs",
                match
                  ? "border-success/50 bg-success/10 font-medium text-success"
                  : "border-border text-muted-foreground"
              )}
            >
              {match ? <CheckIcon className="h-3 w-3" /> : <XIcon className="h-3 w-3" />}
              {plug}
            </span>
          );
        })}
      </div>
      <p
        role="status"
        className={cn(
          "mt-2 text-xs font-medium",
          compatible ? "text-success" : "text-destructive"
        )}
      >
        {compatible
          ? `${chargerName} fits - ${adapterNote.toLowerCase()}.`
          : `${chargerName} does not fit your ${carPlug} port.`}
      </p>
    </div>
  );
});

export default ConnectorCompatibilityCard;
