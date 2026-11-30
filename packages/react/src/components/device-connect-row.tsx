"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DeviceConnectRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  name: string;
  kind: "phone" | "speaker" | "tv" | "car" | "computer";
  state: "available" | "connecting" | "connected" | "unavailable";
  onConnect?: () => void;
  onDisconnect?: () => void;
}

const KW = { phone: "Phone", speaker: "Speaker", tv: "TV", car: "Car", computer: "Computer" };
const SW = { available: "Available", connecting: "Connecting", connected: "Connected, playing here", unavailable: "Not reachable" };

/** A device picker row. The device name, its kind and state in words, and a Connect, Disconnect or nothing, for each state. The connected row has a heavy border and a tick, a connecting one is dashed, and an unreachable one is muted and disabled. */
const DeviceConnectRow = React.forwardRef<HTMLDivElement, DeviceConnectRowProps>(({ name, kind, state, onConnect, onDisconnect, className, ...props }, ref) => (
  <div ref={ref} className={cn("flex w-full max-w-md items-center gap-3 rounded-md border p-3", state === "connected" ? "border-2 border-foreground" : state === "connecting" ? "border-2 border-dashed border-foreground" : "border-border", state === "unavailable" && "text-muted-foreground", className)} {...props}>
    <div className="min-w-0 flex-1"><p className={cn("truncate text-sm font-semibold", state === "unavailable" ? "text-muted-foreground" : "text-foreground")}>{name}</p><p className="text-xs text-muted-foreground">{KW[kind]}, {state === "connected" && <svg aria-hidden viewBox="0 0 20 20" className="inline h-3.5 w-3.5 text-foreground" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>} {SW[state]}</p></div>
    {state === "available" && <button type="button" onClick={onConnect} aria-label={`Connect to ${name}`} className="min-h-10 shrink-0 rounded-md border-2 border-foreground bg-foreground px-3 text-sm font-semibold text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">Connect</button>}
    {state === "connected" && <button type="button" onClick={onDisconnect} aria-label={`Disconnect from ${name}`} className="min-h-10 shrink-0 rounded-md border-2 border-foreground px-3 text-sm font-semibold text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">Disconnect</button>}
    {state === "connecting" && <span className="shrink-0 text-xs font-semibold text-foreground">Please wait</span>}
  </div>
));
DeviceConnectRow.displayName = "DeviceConnectRow";

export { DeviceConnectRow };
