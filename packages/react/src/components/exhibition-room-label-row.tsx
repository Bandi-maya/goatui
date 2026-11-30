"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface ExhibitionRoomLabelRowProps extends Base {
  /** Room name, for example "Room 2". */
  room: string;
  /** Number of works in the room. */
  works: number;
  /** Short note. */
  note?: string;
}

/** Exhibition room label row with a count of works. */
export const ExhibitionRoomLabelRow = React.forwardRef<HTMLDivElement, ExhibitionRoomLabelRowProps>(({ room, works, note, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? room}</p>
        {note && <p className="m-0 break-words text-xs text-muted-foreground">{note}</p>}
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground tabular-nums", "bg-muted")}>{works} {works === 1 ? "work" : "works"}</span>
    </div>
  );
});
ExhibitionRoomLabelRow.displayName = "ExhibitionRoomLabelRow";
