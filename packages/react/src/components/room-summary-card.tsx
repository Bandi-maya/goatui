"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { Button } from "./button";
import { ChevronRightIcon, ThermometerIcon } from "../lib/icons";

export interface RoomDevice {
  id: string;
  name: string;
  on: boolean;
}

export interface RoomSummaryCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onOpen" | "onDrag" | "onDragStart" | "onDragEnd" | "onDragOver" | "onAnimationStart" | "onAnimationEnd"> {
  room?: string;
  temperatureC?: number;
  humidityPct?: number;
  devices?: RoomDevice[];
  onAllOff?: () => void;
  onOpen?: () => void;
}

const DEFAULT_DEVICES: RoomDevice[] = [
  { id: "l1", name: "Ceiling light", on: true },
  { id: "t1", name: "Thermostat", on: true },
  { id: "s1", name: "Speaker", on: false },
  { id: "p1", name: "Air purifier", on: true },
];

const RoomSummaryCard = React.forwardRef<HTMLDivElement, RoomSummaryCardProps>(
  ({ room = "Living room", temperatureC = 21.5, humidityPct = 42, devices = DEFAULT_DEVICES, onAllOff, onOpen, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const onCount = devices.filter((d) => d.on).length;

    return (
      <motion.div
        ref={ref}
        whileTap={reduce ? undefined : { scale: 0.99 }}
        className={cn("w-full max-w-[320px] rounded-2xl border border-border bg-card p-4 shadow-sm", className)}
        {...props}
      >
        <button type="button" onClick={onOpen} className="flex w-full items-center justify-between text-left" aria-label={`Open ${room}`}>
          <span>
            <span className="block text-sm font-semibold">{room}</span>
            <span className="text-[11px] text-muted-foreground">
              {onCount} of {devices.length} devices on
            </span>
          </span>
          <ChevronRightIcon className="h-4 w-4 text-muted-foreground" />
        </button>
        <div className="mt-3 flex gap-2">
          <span className="flex items-center gap-1 rounded-full bg-muted px-2 py-1 text-[11px] text-muted-foreground">
            <ThermometerIcon className="h-3 w-3" />
            {temperatureC.toFixed(1)}°
          </span>
          <span className="flex items-center gap-1 rounded-full bg-muted px-2 py-1 text-[11px] text-muted-foreground">
            {humidityPct}% humidity
          </span>
        </div>
        <ul className="mt-3 space-y-1.5">
          {devices.map((d) => (
            <li key={d.id} className="flex items-center gap-2 text-xs">
              <span className={cn("h-1.5 w-1.5 rounded-full", d.on ? "bg-success" : "bg-muted-foreground/30")} />
              <span className={cn(d.on ? "text-foreground" : "text-muted-foreground")}>{d.name}</span>
            </li>
          ))}
        </ul>
        <Button variant="ghost" size="sm" className="mt-3 w-full" onClick={onAllOff} disabled={onCount === 0}>
          All off
        </Button>
      </motion.div>
    );
  }
);
RoomSummaryCard.displayName = "RoomSummaryCard";

export { RoomSummaryCard };
