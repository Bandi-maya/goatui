"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { card, smallBtn } from "../lib/status-kit";

export interface EcoTip { id: string; title: string; body: string }
export interface EcoTipCardProps {
  tips: readonly EcoTip[];
  /** Index shown first. Default 0. */
  start?: number;
  onSave?: (tip: EcoTip, saved: boolean) => void;
  className?: string;
}

/** A tip with Previous, Next and Save. Position is written ("Tip 2 of 5") and wraps around. */
function EcoTipCard({ tips, start = 0, onSave, className }: EcoTipCardProps) {
  const [i, setI] = React.useState(Math.max(0, Math.min(tips.length - 1, start)));
  const [saved, setSaved] = React.useState<Record<string, boolean>>({});
  if (tips.length === 0) return null;
  const tip = tips[i];
  const go = (d: number) => setI((i + d + tips.length) % tips.length);
  return (
    <section aria-label="Tip of the day" className={cn(card, "w-full max-w-sm space-y-2", className)}>
      <p className="text-xs text-muted-foreground">Tip {i + 1} of {tips.length}</p>
      <div aria-live="polite"><h3 className="text-sm font-semibold text-foreground">{tip.title}</h3><p className="text-sm text-muted-foreground">{tip.body}</p></div>
      <div className="flex gap-1">
        <button type="button" className={cn(smallBtn, "border border-border")} onClick={() => go(-1)}>Previous</button>
        <button type="button" className={cn(smallBtn, "border border-border")} onClick={() => go(1)}>Next</button>
        <button type="button" aria-pressed={!!saved[tip.id]} className={cn(smallBtn, "ml-auto", saved[tip.id] ? "bg-primary text-primary-foreground hover:bg-primary" : "border border-border")} onClick={() => { const n = !saved[tip.id]; setSaved({ ...saved, [tip.id]: n }); onSave?.(tip, n); }}>{saved[tip.id] ? "Saved" : "Save"}</button>
      </div>
    </section>
  );
}

export { EcoTipCard };
