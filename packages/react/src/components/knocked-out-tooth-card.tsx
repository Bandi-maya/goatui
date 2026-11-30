"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface KnockedOutToothCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  minutesSinceInjury?: number;
  storedIn?: "milk" | "saline" | "not stored";
  onCall?: () => void;
}

const STORE_LABEL = { milk: "Stored in milk", saline: "Stored in saline", "not stored": "Not stored yet" } as const;

/** Knocked-out tooth card: minutes matter, storage and call action. */
export const KnockedOutToothCard = React.forwardRef<HTMLDivElement, KnockedOutToothCardProps>(function KnockedOutToothCard(
  { className, minutesSinceInjury = 25, storedIn = "milk", onCall, ...props }, ref
) {
  const urgent = minutesSinceInjury >= 30;
  return (
    <div ref={ref} className={cn("w-full max-w-sm rounded-lg border px-3.5 py-3", urgent ? "border-destructive/50 bg-destructive/10" : "border-warning/50 bg-warning/10", className)} {...props}>
      <p className="break-words text-sm font-semibold text-foreground">Knocked-out tooth</p>
      <p className="mt-0.5 break-words text-xs text-muted-foreground">
        <span className={cn("font-bold tabular-nums", urgent ? "text-destructive" : "text-warning")}>{minutesSinceInjury} min</span>
        {" "}since injury · {STORE_LABEL[storedIn]}
      </p>
      <p className="mt-1.5 break-words text-xs leading-relaxed text-foreground">
        Hold the tooth by the crown, not the root. Best chance of saving it is within the hour.
      </p>
      <button
        type="button"
        onClick={onCall}
        className={cn("mt-2 rounded-md bg-destructive px-2.5 py-1 text-xs font-medium text-destructive-foreground hover:bg-destructive/90", FOCUS_RING)}
      >
        Call the clinic now
      </button>
    </div>
  );
});
