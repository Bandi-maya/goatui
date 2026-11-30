"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface XiPlayer {
  id: string;
  name: string;
  number: number;
  line: number;
  order: number;
}

const DEFAULT_XI: XiPlayer[] = [
  { id: "g1", name: "Gurpreet", number: 1, line: 0, order: 0 },
  { id: "d1", name: "Bheke", number: 4, line: 1, order: 0 },
  { id: "d2", name: "Jhingan", number: 5, line: 1, order: 1 },
  { id: "d3", name: "Akash", number: 3, line: 1, order: 2 },
  { id: "m1", name: "Suresh", number: 8, line: 2, order: 0 },
  { id: "m2", name: "Thapa", number: 10, line: 2, order: 1 },
  { id: "f1", name: "Chhangte", number: 7, line: 3, order: 0 },
  { id: "f2", name: "Chhetri", number: 11, line: 3, order: 1 },
];

const LINE_LABELS = ["GK", "DEF", "MID", "FWD"];

/** Starting XI on a mini pitch, grouped by formation line. */
export interface StartingXiCardProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  team?: string;
  formation?: string;
  players?: XiPlayer[];
  onSelect?: (id: string) => void;
}

export const StartingXiCard = React.forwardRef<HTMLDivElement, StartingXiCardProps>(
  function StartingXiCard(
    { className, team = "India", formation = "4-3-2", players = DEFAULT_XI, onSelect, ...props },
    ref
  ) {
    const lines = [0, 1, 2, 3].map((l) => players.filter((p) => p.line === l));
    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-baseline justify-between">
          <h4 className="font-serif text-lg text-foreground">{team} XI</h4>
          <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary tabular-nums">
            {formation}
          </span>
        </div>
        <div className="mt-3 space-y-2 rounded-md border border-dashed border-border p-2">
          {lines.map((line, li) => (
            <div key={li} className="flex items-center gap-1.5">
              <span className="w-8 shrink-0 text-[9px] font-semibold uppercase text-muted-foreground">
                {LINE_LABELS[li]}
              </span>
              <div className="flex flex-1 justify-around">
                {line.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => onSelect?.(p.id)}
                    className="flex flex-col items-center gap-0.5"
                  >
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/10 text-[10px] font-bold text-primary tabular-nums">
                      {p.number}
                    </span>
                    <span className="max-w-14 truncate text-[9px] text-muted-foreground">{p.name}</span>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }
);

export default StartingXiCard;
