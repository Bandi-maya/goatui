"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface GameLibraryShelfRowProps extends Base {
  game: string;
  /** Short line, for example "Strategy, 2 to 4 players". */
  detail?: string;
  /** True when the box is on the shelf. */
  onShelf: boolean;
  onBorrow?: () => void;
}

/** Game library row. Says On shelf or At a table. */
export const GameLibraryShelfRow = React.forwardRef<HTMLDivElement, GameLibraryShelfRowProps>(({ game, detail, onShelf, onBorrow, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
    <div className="w-0 min-w-0 flex-1">
      <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? game}</p>
      {detail && <p className="m-0 break-words text-xs text-muted-foreground">{detail}</p>}
    </div>
    <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground", onShelf ? "bg-success/15" : "bg-warning/20")}>{onShelf ? "On shelf" : "At a table"}</span>
    {onBorrow && onShelf && <button type="button" onClick={onBorrow} aria-label={`Take ${game} to a table`} className="h-8 shrink-0 appearance-none rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Take</button>}
  </div>
));
GameLibraryShelfRow.displayName = "GameLibraryShelfRow";
