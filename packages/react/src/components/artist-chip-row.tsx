"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { InitialsAvatar } from "../lib/select-shared";

export interface ArtistChip {
  id: string;
  name: string;
  avatarUrl?: string;
}

export interface ArtistChipRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  artists?: ArtistChip[];
  selectedId?: string;
  onSelect?: (id: string) => void;
}

/** Artist chip row: horizontally scrollable artist chips with avatars. */
export const ArtistChipRow = React.forwardRef<HTMLDivElement, ArtistChipRowProps>(function ArtistChipRow(
  { className, artists = [], selectedId, onSelect, ...props }, ref
) {
  return (
    <div ref={ref} role="listbox" aria-label="Artists" className={cn("flex w-full gap-2 overflow-x-auto py-1", className)} {...props}>
      {artists.map((a) => {
        const selected = selectedId === a.id;
        return (
          <button
            key={a.id}
            type="button"
            role="option"
            aria-selected={selected}
            onClick={() => onSelect?.(a.id)}
            className={cn(
              "flex shrink-0 items-center gap-2 rounded-full border py-1 pl-1 pr-3 transition-colors duration-150 ease-out motion-reduce:transition-none",
              selected ? "border-primary bg-primary/10" : "border-border bg-card",
              FOCUS_RING
            )}
          >
            {a.avatarUrl ? <img alt="" src={a.avatarUrl} className="size-6 rounded-full bg-muted object-cover" /> : <InitialsAvatar name={a.name} size={24} />}
            <span className={cn("text-xs font-medium", selected ? "text-primary" : "text-foreground")}>{a.name}</span>
          </button>
        );
      })}
    </div>
  );
});
