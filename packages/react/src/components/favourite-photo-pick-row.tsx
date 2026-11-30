"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface FavouritePhotoPickRowProps extends Base {
  /** Photo name, for example "IMG_0412". */
  photo: string;
  /** Short note, for example "Portrait, window light". */
  note?: string;
  picked: boolean;
  onPickChange?: (picked: boolean) => void;
}

/** Favourite photo pick row. The button says Pick or Picked. */
export const FavouritePhotoPickRow = React.forwardRef<HTMLDivElement, FavouritePhotoPickRowProps>(({ photo, note, picked, onPickChange, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? photo}</p>
        {note && <p className="m-0 break-words text-xs text-muted-foreground">{note}</p>}
      </div>
      <button type="button" aria-pressed={picked} aria-label={`${picked ? "Unpick" : "Pick"} ${photo}`} onClick={() => onPickChange?.(!picked)} className={cn("h-8 shrink-0 appearance-none rounded-full border px-3 text-xs font-semibold text-foreground active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", picked ? "border-primary bg-primary/10" : "border-border bg-card hover:bg-muted")}>{picked ? "Picked" : "Pick"}</button>
    </div>
  );
});
FavouritePhotoPickRow.displayName = "FavouritePhotoPickRow";
