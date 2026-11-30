"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface PortForwardRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onOpen"> {
  localPort?: number;
  remotePort?: number;
  service?: string;
  protocol?: "http" | "tcp";
  active?: boolean;
  onOpen?: (url: string) => void;
}

/** Port forward row mapping local to remote, with an open action. */
export const PortForwardRow = React.forwardRef<HTMLDivElement, PortForwardRowProps>(function PortForwardRow(
  { className, localPort = 3000, remotePort = 80, service = "web", protocol = "http", active = true, onOpen, ...props }, ref
) {
  const address = protocol === "http" ? `http://localhost:${localPort}` : `localhost:${localPort}`;
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 rounded-lg px-2 py-1.5", className)} {...props}>
      <span aria-hidden="true" className={cn("size-1.5 shrink-0 rounded-full", active ? "bg-success" : "bg-muted-foreground/50")} />
      <span className="min-w-0 flex-1 truncate font-mono text-[12px] text-foreground">
        :{localPort} <span aria-hidden="true" className="text-muted-foreground">&rarr;</span> {service}:{remotePort}
        <span className="sr-only">{`forwarded to ${service} port ${remotePort}`}</span>
      </span>
      <span className="shrink-0 text-xs uppercase text-muted-foreground">{protocol}</span>
      {onOpen && (
        <button
          type="button"
          disabled={!active}
          onClick={() => onOpen(address)}
          className={cn("shrink-0 rounded-md border border-border px-2.5 py-1 text-xs font-medium text-foreground hover:bg-muted disabled:opacity-50", FOCUS_RING)}
        >
          Open
        </button>
      )}
    </div>
  );
});
