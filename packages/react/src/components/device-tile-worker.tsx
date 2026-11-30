"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { focusRing, useControllable } from "../lib/iot-utils";

export interface DeviceTilePropsWorker extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children" | "onChange" | "role"> {
  name: string;
  room?: string;
  icon?: React.ReactNode;
  /** Short status text, for example "70% brightness". Shown while on. */
  status?: string;
  on?: boolean;
  defaultOn?: boolean;
  onOnChange?: (on: boolean) => void;
}

/** A smart device tile. The whole tile is one switch. */
const DeviceTileWorker = React.forwardRef<HTMLButtonElement, DeviceTilePropsWorker>(({ name, room, icon, status, on, defaultOn = false, onOnChange, disabled, className, onClick, ...props }, ref) => {
  const [isOn, setOn] = useControllable(on, defaultOn, onOnChange);
  return (
    <button
      ref={ref}
      type="button"
      role="switch"
      aria-checked={isOn}
      aria-label={name}
      disabled={disabled}
      onClick={(e) => {
        onClick?.(e);
        if (!e.defaultPrevented) setOn(!isOn);
      }}
      className={cn("flex min-h-11 w-40 flex-col items-start gap-3 rounded-2xl border border-border p-4 text-left shadow-md transition-[transform,background-color] duration-150 active:scale-[0.97] disabled:opacity-50 motion-reduce:transition-none", isOn ? "bg-primary text-primary-foreground" : "bg-card text-card-foreground", focusRing, className)}
      {...props}
    >
      <span className="flex w-full items-center justify-between">
        <span aria-hidden="true" className="text-xl leading-none">{icon}</span>
        <span aria-hidden="true" className={cn("rounded-full px-2 py-0.5 text-[11px] font-bold", isOn ? "bg-primary-foreground/20" : "bg-secondary text-secondary-foreground")}>{isOn ? "On" : "Off"}</span>
      </span>
      <span aria-hidden="true" className="min-w-0">
        <span className="block truncate text-sm font-semibold">{name}</span>
        <span className={cn("block truncate text-xs", isOn ? "opacity-80" : "text-muted-foreground")}>{isOn && status ? status : room}</span>
      </span>
    </button>
  );
});
DeviceTileWorker.displayName = "DeviceTileWorker";

export { DeviceTileWorker };
