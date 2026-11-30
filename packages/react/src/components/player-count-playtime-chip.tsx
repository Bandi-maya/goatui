"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface PlayerCountPlaytimeChipProps extends Base {
  minPlayers: number;
  maxPlayers: number;
  /** Typical play time in minutes. */
  minutes: number;
}

/** Player count and play time, written out as one chip. */
export const PlayerCountPlaytimeChip = React.forwardRef<HTMLSpanElement, PlayerCountPlaytimeChipProps>(({ minPlayers, maxPlayers, minutes, className, label, ...props }, ref) => {
  const players = minPlayers === maxPlayers ? `${minPlayers} ${minPlayers === 1 ? "player" : "players"}` : `${minPlayers} to ${maxPlayers} players`;
  return <span ref={ref} className={cn("inline-flex h-7 items-center rounded-full bg-muted px-3 text-xs font-semibold tabular-nums text-foreground", className)} {...props}>{label ?? `${players} \u00b7 ${minutes} min`}</span>;
});
PlayerCountPlaytimeChip.displayName = "PlayerCountPlaytimeChip";
