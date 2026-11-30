"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { cardShell, pillButton } from "../lib/iot-utils";

export type GarageDoorState = "open" | "closed" | "opening" | "closing";

export interface GarageDoorControlProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children" | "onChange" | "onToggle"> {
  name?: string;
  /** Controlled state. When omitted, the button flips between open and closed itself. */
  state?: GarageDoorState;
  defaultState?: "open" | "closed";
  /** Called with the requested state. */
  onToggle?: (next: "open" | "closed") => void;
}

/** A garage door control. The button is disabled while the door is moving. */
const GarageDoorControl = React.forwardRef<HTMLDivElement, GarageDoorControlProps>(({ name = "Garage door", state, defaultState = "closed", onToggle, className, ...props }, ref) => {
  const [inner, setInner] = React.useState<"open" | "closed">(defaultState);
  const current: GarageDoorState = state ?? inner;
  const moving = current === "opening" || current === "closing";
  const next = current === "open" ? "closed" : "open";
  return (
    <div ref={ref} className={cn(cardShell, "max-w-[280px]", className)} {...props}>
      <strong className="block text-sm">{name}</strong>
      <span role="status" className={cn("text-sm font-semibold capitalize", current === "open" ? "text-warning" : current === "closed" ? "text-success" : "text-muted-foreground")}>{current}</span>
      <button type="button" disabled={moving} onClick={() => { if (state === undefined) setInner(next); onToggle?.(next); }} className={cn(pillButton, "mt-3 w-full bg-primary text-primary-foreground disabled:opacity-50")}>
        {moving ? "Moving…" : current === "open" ? "Close" : "Open"}
      </button>
    </div>
  );
});
GarageDoorControl.displayName = "GarageDoorControl";

export { GarageDoorControl };
