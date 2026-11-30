"use client";

import * as React from "react";
import { cn } from "../lib/utils";
 import { ChevronDownIcon } from "../lib/icons";

export interface QuestObjective { id: string; text: string; have: number; need: number }
export interface Quest { id: string; title: string; reward?: string; objectives: readonly QuestObjective[] }
export interface QuestLogProps extends React.HTMLAttributes<HTMLDivElement> {
  quests: readonly Quest[];
  /** Id of the pinned quest. */
  pinnedId?: string;
  onPinChange?: (id: string | null) => void;
}

/** Quest list. Each quest folds to its objectives with counts, shows done out of total, and can be pinned to the top. */
const QuestLog = React.forwardRef<HTMLDivElement, QuestLogProps>(({ quests, pinnedId, onPinChange, className, ...props }, ref) => {
  const [open, setOpen] = React.useState<string | null>(quests[0]?.id ?? null);
  const [pin, setPin] = React.useState<string | null>(pinnedId ?? null);
  const cur = pinnedId !== undefined ? pinnedId : pin;
  const sorted = [...quests].sort((a, b) => Number(b.id === cur) - Number(a.id === cur));
  return (
    <div ref={ref} className={cn("rounded-md border border-border bg-card", className)} {...props}>
      {sorted.map((q) => {
        const done = q.objectives.filter((o) => o.have >= o.need).length, isOpen = open === q.id, complete = done === q.objectives.length;
        return (
          <section key={q.id} className="border-b border-border last:border-b-0">
            <div className="flex items-center">
              <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : q.id)} className="flex min-h-12 flex-1 items-center gap-2 px-3 py-2 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                <ChevronDownIcon className={cn("h-4 w-4 text-muted-foreground transition-transform duration-200", !isOpen && "-rotate-90")} />
                <span className={cn("flex-1 text-sm font-medium", complete ? "text-muted-foreground line-through" : "text-foreground")}>{q.title}</span>
                <span className="text-xs tabular-nums text-muted-foreground">{complete ? "Complete" : `${done}/${q.objectives.length}`}</span>
              </button>
              <button type="button" aria-pressed={cur === q.id} onClick={() => { const n = cur === q.id ? null : q.id; setPin(n); onPinChange?.(n); }} className="mr-2 h-8 rounded-md border border-border px-2 text-xs text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring aria-pressed:bg-primary aria-pressed:text-primary-foreground">{cur === q.id ? "Pinned" : "Pin"}</button>
            </div>
            {isOpen && <div className="px-3 pb-3"><ul className="space-y-2">{q.objectives.map((o) => <li key={o.id}><div className="flex justify-between text-sm"><span className={o.have >= o.need ? "text-muted-foreground line-through" : "text-foreground"}>{o.text}</span><span className="tabular-nums text-muted-foreground">{Math.min(o.have, o.need)}/{o.need}</span></div><div role="progressbar" aria-label={o.text} aria-valuemin={0} aria-valuemax={o.need} aria-valuenow={Math.min(o.have, o.need)} className="mt-1 h-1.5 overflow-hidden rounded-full bg-muted"><div className="h-full bg-primary" style={{ width: `${Math.min(o.have / o.need, 1) * 100}%` }} /></div></li>)}</ul>{q.reward && <p className="mt-2 text-xs text-muted-foreground">Reward: {q.reward}</p>}</div>}
          </section>
        );
      })}
    </div>
  );
});
QuestLog.displayName = "QuestLog";

export { QuestLog };
