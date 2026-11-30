"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { BriefcaseIcon, HomeIcon, PinIcon, XSmallIcon } from "../lib/geo";

export interface SavedPlace { id: string; label: string; kind?: "home" | "work" | "other"; address?: string }

export interface SavedPlaceChipsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  places: SavedPlace[];
  selectedId?: string | null;
  onSelect: (place: SavedPlace) => void;
  /** Shows a remove button on each chip. */
  onRemove?: (place: SavedPlace) => void;
  /** Shows an Add place chip. */
  onAdd?: () => void;
  /** Accessible name. Default "Saved places". */
  label?: string;
}

const icon = (k?: SavedPlace["kind"]) => (k === "home" ? <HomeIcon /> : k === "work" ? <BriefcaseIcon /> : <PinIcon />);

/** Row of saved places (home, work, others) as chips. Selecting one sets aria-pressed. Chips wrap, each 44px high. */
export function SavedPlaceChips({ places, selectedId, onSelect, onRemove, onAdd, label = "Saved places", className, ...props }: SavedPlaceChipsProps) {
  return (
    <div role="group" aria-label={label} className={cn("flex flex-wrap gap-2", className)} {...props}>
      {places.map((p) => {
        const sel = p.id === selectedId;
        return (
          <span key={p.id} className={cn("inline-flex min-h-11 items-center rounded-full border bg-card text-sm text-card-foreground", sel ? "border-primary bg-muted" : "border-border")}>
            <button type="button" aria-pressed={sel} title={p.address} onClick={() => onSelect(p)} className={cn("inline-flex min-h-11 items-center gap-2 rounded-full pl-4 focus-visible:outline-2 focus-visible:outline-ring", onRemove ? "pr-1" : "pr-4")}>{icon(p.kind)}{p.label}</button>
            {onRemove && <button type="button" aria-label={`Remove ${p.label}`} onClick={() => onRemove(p)} className="inline-flex size-11 items-center justify-center rounded-full text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"><XSmallIcon width={14} height={14} /></button>}
          </span>
        );
      })}
      {onAdd && <button type="button" onClick={onAdd} className="inline-flex min-h-11 items-center rounded-full border border-dashed border-border px-4 text-sm text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring">Add place</button>}
    </div>
  );
}
