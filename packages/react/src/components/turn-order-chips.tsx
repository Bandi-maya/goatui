"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface TurnOrderPlayer { id: string; name: string }
export interface TurnOrderChipsProps extends Base {
  players: TurnOrderPlayer[];
  /** Id of the player whose turn it is. */
  activeId: string;
  onPick?: (id: string) => void;
}

/** Turn order chips with an active marker. The active chip says "Up now" and has aria-current. */
export const TurnOrderChips = React.forwardRef<HTMLOListElement, TurnOrderChipsProps>(({ players, activeId, onPick, className, label, ...props }, ref) => (
  <ol ref={ref} aria-label={label ?? "Turn order"} className={cn("m-0 flex w-full max-w-lg list-none flex-wrap gap-2 p-0", className)} {...(props as React.HTMLAttributes<HTMLOListElement>)}>
    {players.map((p, i) => { const on = p.id === activeId; const cls = cn("inline-flex h-8 appearance-none items-center gap-1.5 rounded-full border px-3 text-xs font-semibold", on ? "border-primary bg-primary/10 text-foreground" : "border-border bg-card text-muted-foreground"); const inner = <><span className="tabular-nums">{i + 1}</span>{p.name}{on && <span className="text-[11px] text-primary">Up now</span>}</>;
      return <li key={p.id} aria-current={on ? "step" : undefined}>{onPick ? <button type="button" onClick={() => onPick(p.id)} className={cn(cls, "transition-transform active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring")}>{inner}</button> : <span className={cls}>{inner}</span>}</li>; })}
  </ol>
));
TurnOrderChips.displayName = "TurnOrderChips";
