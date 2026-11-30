"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export type BoxCondition = "mint" | "good" | "worn";
export interface GameBoxConditionRowProps extends Base {
  game: string;
  condition: BoxCondition;
  note?: string;
}

const BC: Record<BoxCondition, { word: string; cls: string }> = { mint: { word: "Mint", cls: "bg-success/15" }, good: { word: "Good", cls: "bg-muted" }, worn: { word: "Worn", cls: "bg-warning/20" } };

/** Game box condition with a written grade. */
export const GameBoxConditionRow = React.forwardRef<HTMLDivElement, GameBoxConditionRowProps>(({ game, condition, note, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
    <div className="w-0 min-w-0 flex-1">
      <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? game}</p>
      {note && <p className="m-0 break-words text-xs text-muted-foreground">{note}</p>}
    </div>
    <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground", BC[condition].cls)}>{BC[condition].word}</span>
  </div>
));
GameBoxConditionRow.displayName = "GameBoxConditionRow";
