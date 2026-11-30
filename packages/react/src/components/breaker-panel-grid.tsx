"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FlagIcon } from "../lib/icons";

export interface BreakerCircuit {
  name: string;
  state: "on" | "tripped";
}

const DEFAULT_CIRCUITS: BreakerCircuit[] = [
  { name: "Kitchen sockets", state: "tripped" },
  { name: "Kitchen lights", state: "on" },
  { name: "AC bedrooms", state: "on" },
  { name: "Geyser", state: "on" },
  { name: "Washing machine", state: "on" },
  { name: "Living room", state: "on" },
  { name: "Fridge", state: "on" },
  { name: "Inverter", state: "on" },
];

/** Home breaker panel: one cell per circuit, a tripped breaker stands out and can be flagged. */
export interface BreakerPanelGridProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onFlag"> {
  circuits?: BreakerCircuit[];
  trippedAtLabel?: string;
  onFlag?: (circuit: BreakerCircuit) => void;
}

export const BreakerPanelGrid = React.forwardRef<HTMLDivElement, BreakerPanelGridProps>(
  function BreakerPanelGrid(
    {
      className,
      circuits = DEFAULT_CIRCUITS,
      trippedAtLabel = "tripped 3:12 PM",
      onFlag,
      ...props
    },
    ref
  ) {
    const [flagged, setFlagged] = React.useState<string[]>([]);
    const trippedCount = circuits.filter((c) => c.state === "tripped").length;

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm font-medium text-foreground">Breaker panel</p>
          <span
            className={cn(
              "rounded-full px-2 py-0.5 text-xs font-medium",
              trippedCount > 0
                ? "bg-destructive/10 text-destructive"
                : "bg-success/10 text-success"
            )}
          >
            {trippedCount > 0 ? `${trippedCount} tripped` : "All on"}
          </span>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-1.5 sm:grid-cols-4">
          {circuits.map((circuit) => {
            const tripped = circuit.state === "tripped";
            const isFlagged = flagged.includes(circuit.name);
            return (
              <button
                key={circuit.name}
                type="button"
                disabled={!tripped}
                aria-pressed={isFlagged}
                aria-label={
                  tripped
                    ? `${circuit.name}, ${trippedAtLabel}. Flag for the electrician.`
                    : `${circuit.name}, on`
                }
                onClick={() => {
                  setFlagged((list) =>
                    isFlagged
                      ? list.filter((n) => n !== circuit.name)
                      : [...list, circuit.name]
                  );
                  onFlag?.(circuit);
                }}
                className={cn(
                  "rounded-md border p-2 text-left transition-colors",
                  tripped
                    ? isFlagged
                      ? "border-warning/60 bg-warning/10"
                      : "border-destructive/50 bg-destructive/10"
                    : "border-border bg-background"
                )}
              >
                <p className="truncate text-xs font-medium text-foreground">{circuit.name}</p>
                <p
                  className={cn(
                    "mt-0.5 text-[10px] font-medium",
                    tripped
                      ? isFlagged
                        ? "text-warning"
                        : "text-destructive"
                      : "text-muted-foreground"
                  )}
                >
                  {tripped ? (
                    isFlagged ? (
                      "Flagged for electrician"
                    ) : (
                      <>
                        <FlagIcon className="mr-0.5 inline h-2.5 w-2.5" /> Tripped
                      </>
                    )
                  ) : (
                    "On"
                  )}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    );
  }
);

export default BreakerPanelGrid;
