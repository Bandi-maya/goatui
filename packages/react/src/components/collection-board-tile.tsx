"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CollectionBoard {
  id: string;
  name: string;
  itemCount: number;
  thumbs: string[];
  updated: string;
}

export interface CollectionBoardTileProps extends React.HTMLAttributes<HTMLDivElement> {
  board?: CollectionBoard;
  onOpen?: (id: CollectionBoard["id"]) => void;
}

const DEFAULT_BOARD: CollectionBoard = {
  id: "cb-1",
  name: "Monsoon layers",
  itemCount: 12,
  thumbs: ["Linen shirt", "Rain jacket", "Canvas tote", "Deck shoes"],
  updated: "2d ago",
};

const THUMB_TONES = ["bg-primary/15", "bg-success/15", "bg-warning/15", "bg-destructive/15"];

const CollectionBoardTile = React.forwardRef<HTMLDivElement, CollectionBoardTileProps>(
  ({ className, board = DEFAULT_BOARD, onOpen, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "w-full max-w-full overflow-hidden rounded-md border border-border bg-card",
        "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
        className
      )}
      {...props}
    >
      <button
        type="button"
        onClick={() => onOpen?.(board.id)}
        aria-label={`Open ${board.name}`}
        className="block w-full text-left"
      >
        <span className="grid grid-cols-2 gap-px bg-border" aria-hidden>
          {board.thumbs.slice(0, 4).map((t, i) => (
            <span
              key={t}
              className={cn("flex h-16 items-center justify-center text-[10px] text-muted-foreground", THUMB_TONES[i % 4])}
            >
              {t}
            </span>
          ))}
        </span>
        <span className="block p-3">
          <span className="block truncate font-serif text-base text-foreground">{board.name}</span>
          <span className="mt-0.5 block text-[11px] text-muted-foreground">
            <span className="tabular-nums">{board.itemCount}</span> items · updated {board.updated}
          </span>
        </span>
      </button>
    </div>
  )
);
CollectionBoardTile.displayName = "CollectionBoardTile";

export { CollectionBoardTile };
