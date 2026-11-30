"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface RoomBookingCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect" | "title"> {
  name?: string;
  capacity?: number;
  floor?: string;
  features?: string[];
  /** Next free window, e.g. "Free from 14:00". */
  availability?: string;
  available?: boolean;
  selected?: boolean;
  onSelect?: () => void;
}

const DEMO_FEATURES = ["Screen", "Whiteboard", "Video"];

/** Meeting room booking card with capacity, features and availability. */
export const RoomBookingCard = React.forwardRef<HTMLDivElement, RoomBookingCardProps>(function RoomBookingCard(
  { className, name = "Kodaikanal", capacity = 6, floor = "Floor 3", features = DEMO_FEATURES, availability = "Free from 14:00", available = true, selected = false, onSelect, ...props }, ref
) {
  return (
    <div
      ref={ref}
      data-selected={selected || undefined}
      className={cn("w-full max-w-xs rounded-xl border bg-card p-4 text-card-foreground", selected ? "border-primary" : "border-border", className)}
      {...props}
    >
      <div className="flex items-center justify-between gap-2">
        <p className="min-w-0 break-words text-sm font-semibold text-foreground">{name}</p>
        <span className={cn("flex shrink-0 items-center gap-1.5 text-xs font-medium", available ? "text-success" : "text-destructive")}>
          <span className={cn("size-1.5 rounded-full", available ? "bg-success" : "bg-destructive")} />
          {availability}
        </span>
      </div>
      <p className="mt-1 text-xs tabular-nums text-muted-foreground">
        {capacity} people · {floor}
      </p>
      <ul className="mt-2 flex list-none flex-wrap gap-1.5">
        {features.map((f) => (
          <li key={f} className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-medium text-muted-foreground">
            {f}
          </li>
        ))}
      </ul>
      {onSelect && (
        <button
          type="button"
          disabled={!available}
          onClick={onSelect}
          className={cn(
            "mt-3 w-full rounded-md px-3 py-1.5 text-xs font-medium disabled:opacity-50",
            selected ? "bg-primary text-primary-foreground hover:bg-primary/90" : "border border-border text-foreground hover:bg-muted",
            FOCUS_RING
          )}
        >
          {selected ? "Selected" : "Book room"}
        </button>
      )}
    </div>
  );
});
