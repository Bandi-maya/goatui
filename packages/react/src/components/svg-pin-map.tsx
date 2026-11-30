"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/use-controllable";

export interface MapPin { id: string; label: string; /** Position as 0 to 100 percent of the map width. */ x: number; /** Position as 0 to 100 percent of the map height. */ y: number }

export interface SvgPinMapProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  pins: MapPin[];
  /** Controlled selected pin id. */
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (id: string) => void;
}

/** A static illustrated map with selectable pins. Pins are real buttons (arrow keys work through Tab), the selected pin lifts and shows its label. */
const SvgPinMap = React.forwardRef<HTMLDivElement, SvgPinMapProps>(({ pins, value, defaultValue = null, onValueChange, className, ...props }, ref) => {
  const [sel, setSel] = useControllable<string | null>(value, defaultValue, (v) => v && onValueChange?.(v));
  return (
    <div ref={ref} className={cn("relative h-56 w-80 max-w-full overflow-hidden rounded-2xl border border-border bg-muted", className)} {...props}>
      <svg aria-hidden viewBox="0 0 320 224" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        <g fill="none" className="stroke-border" strokeLinecap="round"><path d="M0 70H320M0 150H320M90 0V224M220 0V224" strokeWidth="10" /><path d="M0 200 L120 120 L320 40" strokeWidth="6" /></g>
        <rect x="120" y="86" width="60" height="40" rx="10" className="fill-card" opacity=".7" /><rect x="230" y="160" width="70" height="46" rx="10" className="fill-card" opacity=".7" />
      </svg>
      {pins.map((p) => {
        const on = sel === p.id;
        return (
          <button key={p.id} type="button" aria-label={p.label} aria-pressed={on} onClick={() => setSel(p.id)} style={{ left: p.x + "%", top: p.y + "%" }} className="absolute flex h-11 w-11 -translate-x-1/2 -translate-y-full items-end justify-center rounded-full pb-1 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <span className={cn("block h-6 w-6 rounded-full rounded-br-none border-2 border-card shadow-md transition-transform duration-200 ease-out", on ? "-translate-y-1 scale-125 bg-primary" : "bg-foreground")} style={{ rotate: "45deg" }} />
            {on && <span className="pointer-events-none absolute bottom-full mb-1 whitespace-nowrap rounded-full bg-card px-2.5 py-1 text-xs font-medium text-foreground shadow-md">{p.label}</span>}
          </button>
        );
      })}
    </div>
  );
});
SvgPinMap.displayName = "SvgPinMap";

export { SvgPinMap };
