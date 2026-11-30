"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { focusRing, useControllable } from "../lib/ride-utils";

export interface SosShareTripRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children" | "onChange"> {
  /** Who the trip is shared with, for the status text. */
  contacts?: readonly string[];
  sharing?: boolean;
  defaultSharing?: boolean;
  onSharingChange?: (sharing: boolean) => void;
  onSos?: () => void;
}

/** Safety row: a switch to share the live trip and an emergency button. The sharing state is written. */
const SosShareTripRow = React.forwardRef<HTMLDivElement, SosShareTripRowProps>(({ contacts = [], sharing, defaultSharing = false, onSharingChange, onSos, className, ...props }, ref) => {
  const [on, setOn] = useControllable(sharing, defaultSharing, onSharingChange);
  const who = contacts.length ? contacts.join(", ") : "your contacts";
  return (
    <div ref={ref} role="group" aria-label="Trip safety" className={cn("flex w-full max-w-[380px] items-center gap-3 rounded-2xl border border-border bg-card p-3 text-card-foreground", className)} {...props}>
      <div className="min-w-0 flex-1 text-sm">
        <button type="button" role="switch" aria-checked={on} onClick={() => setOn(!on)} className={cn("min-h-11 rounded-full px-3 font-semibold", focusRing)}>Share trip status</button>
        <p className="px-3 text-xs text-muted-foreground">{on ? `Sharing live with ${who}` : "Not sharing"}</p>
      </div>
      <button type="button" onClick={onSos} className={cn("min-h-11 rounded-full bg-destructive px-4 text-sm font-bold text-destructive-foreground", focusRing)}>SOS</button>
    </div>
  );
});
SosShareTripRow.displayName = "SosShareTripRow";

export { SosShareTripRow };
