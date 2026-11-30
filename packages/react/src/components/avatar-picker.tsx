"use client";

import * as React from "react";
import { cn } from "../lib/utils";
 import { useControllable } from "../lib/use-controllable";

export interface AvatarOption { id: string; label: string; /** Symbol shown, such as a letter or emoji. */ symbol: string; locked?: boolean }
export interface AvatarPickerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  options: readonly AvatarOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
}

/** A grid of avatars to choose from, as a radio group with arrow key movement. Locked ones say so and cannot be chosen. */
const AvatarPicker = React.forwardRef<HTMLDivElement, AvatarPickerProps>(({ options, value, defaultValue, onValueChange, className, ...props }, ref) => {
  const [v, setV] = useControllable<string | undefined>(value, defaultValue ?? options.find((o) => !o.locked)?.id, onValueChange as ((n: string | undefined) => void) | undefined);
  const free = options.filter((o) => !o.locked);
  const move = (d: number) => { const k = free.findIndex((o) => o.id === v); setV(free[(k + d + free.length) % free.length].id); };
  return (
    <div ref={ref} role="radiogroup" aria-label="Choose your avatar" className={cn("grid grid-cols-4 gap-2", className)} {...props}>
      {options.map((o) => { const on = v === o.id; return (
        <button key={o.id} type="button" role="radio" aria-checked={on} aria-disabled={o.locked || undefined} disabled={o.locked} tabIndex={on ? 0 : -1} aria-label={`${o.label}${o.locked ? ", locked" : ""}`} onClick={() => setV(o.id)}
          onKeyDown={(e) => { if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); move(1); } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); move(-1); } }}
          className={cn("flex aspect-square flex-col items-center justify-center rounded-md border-2 text-3xl transition-transform active:scale-[0.94] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", on ? "border-foreground bg-muted ring-2 ring-foreground" : "border-border bg-card", o.locked && "border-dashed opacity-50")}><span aria-hidden>{o.locked ? "?" : o.symbol}</span><span className="text-[10px] text-muted-foreground">{o.locked ? "Locked" : o.label}</span></button>); })}
    </div>
  );
});
AvatarPicker.displayName = "AvatarPicker";

export { AvatarPicker };
