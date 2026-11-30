"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/use-controllable";

export interface SavedPlaceWorker { id: string; label: string; address: string }

export interface LocationPickerCardPropsWorker extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  places: SavedPlaceWorker[];
  /** Controlled selected place id. */
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  /** Called when "Use current location" is pressed. */
  onUseCurrent?: () => void;
  title?: string;
}

/** A card for choosing where to go: saved places as a radio group (arrow keys move), plus a "Use current location" action. */
const LocationPickerCardWorker = React.forwardRef<HTMLDivElement, LocationPickerCardPropsWorker>(({ places, value, defaultValue, onValueChange, onUseCurrent, title = "Deliver to", className, ...props }, ref) => {
  const [sel, setSel] = useControllable<string | undefined>(value, defaultValue, (v) => v && onValueChange?.(v));
  const refs = React.useRef<(HTMLButtonElement | null)[]>([]);
  const idx = Math.max(places.findIndex((p) => p.id === sel), 0);
  const key = (e: React.KeyboardEvent, i: number) => {
    const d = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return; e.preventDefault(); const n = (i + d + places.length) % places.length; setSel(places[n].id); refs.current[n]?.focus();
  };
  return (
    <div ref={ref} className={cn("w-80 max-w-full rounded-2xl border border-border bg-card p-4 text-card-foreground", className)} {...props}>
      <h3 id="lp-title" className="m-0 mb-2 text-sm font-semibold">{title}</h3>
      <div role="radiogroup" aria-labelledby="lp-title" className="flex flex-col gap-1">
        {places.map((p, i) => (
          <button key={p.id} ref={(el) => { refs.current[i] = el; }} type="button" role="radio" aria-checked={sel === p.id} tabIndex={i === idx ? 0 : -1} onKeyDown={(e) => key(e, i)} onClick={() => setSel(p.id)} className={cn("flex min-h-11 w-full items-center gap-3 rounded-full py-1.5 pl-3 pr-4 text-left transition-[color,background-color,transform] duration-100 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", sel === p.id ? "bg-primary text-primary-foreground" : "[@media(hover:hover)]:hover:bg-muted")}>
            <span aria-hidden className={cn("h-4 w-4 shrink-0 rounded-full border-2", sel === p.id ? "border-primary-foreground bg-primary-foreground/30" : "border-border")} />
            <span className="min-w-0"><span className="block truncate text-sm font-medium">{p.label}</span><span className={cn("block truncate text-xs", sel === p.id ? "opacity-80" : "text-muted-foreground")}>{p.address}</span></span>
          </button>
        ))}
      </div>
      <button type="button" onClick={onUseCurrent} className="mt-3 inline-flex h-11 w-full items-center justify-center rounded-full border border-border text-sm font-medium transition-[color,background-color,transform] duration-100 active:scale-[0.97] [@media(hover:hover)]:hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Use current location</button>
    </div>
  );
});
LocationPickerCardWorker.displayName = "LocationPickerCardWorker";

export { LocationPickerCardWorker };
