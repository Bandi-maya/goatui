"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Bar, card, smallBtn, type Tone } from "../lib/status-kit";

export interface ReviewCompetency { id: string; label: string; /** 1 to max */ score: number }
export interface ReviewScoreCardProps {
  person: string;
  cycle: string;
  competencies: readonly ReviewCompetency[];
  /** Top of the scale. Default 5. */
  max?: number;
  comment?: string;
  onAcknowledge?: () => void;
  className?: string;
}

const band = (r: number): { word: string; tone: Tone } => (r >= 0.85 ? { word: "Exceeds", tone: "ok" } : r >= 0.6 ? { word: "Meets", tone: "info" } : { word: "Needs work", tone: "warn" });

/** Review result. Overall is the mean of competencies, with a band named in words and a bar per competency. */
function ReviewScoreCard({ person, cycle, competencies, max = 5, comment, onAcknowledge, className }: ReviewScoreCardProps) {
  const [ack, setAck] = React.useState(false);
  const avg = competencies.length ? competencies.reduce((a, c) => a + c.score, 0) / competencies.length : 0;
  const b = band(avg / max);
  return (
    <section aria-label={`Performance review for ${person}`} className={cn(card, "w-full max-w-md space-y-3", className)}>
      <header className="flex items-start justify-between gap-3">
        <div><h3 className="text-sm font-semibold text-foreground">{person}</h3><p className="text-xs text-muted-foreground">{cycle}</p></div>
        <div className="text-right"><p className="text-2xl font-semibold tabular-nums text-foreground">{avg.toFixed(1)}<span className="text-sm font-normal text-muted-foreground"> / {max}</span></p><p className="text-xs font-medium text-muted-foreground">{b.word}</p></div>
      </header>
      <ul className="space-y-2">
        {competencies.map((c) => { const k = band(c.score / max); return (
          <li key={c.id}><div className="mb-1 flex justify-between text-xs"><span className="text-foreground">{c.label}</span><span className="tabular-nums text-muted-foreground">{c.score} / {max}, {k.word}</span></div><Bar value={c.score} max={max} tone={k.tone} label={c.label} /></li>
        ); })}
      </ul>
      {comment && <p className="rounded-xl bg-muted p-3 text-sm text-foreground">{comment}</p>}
      <p role="status" className="text-sm text-muted-foreground">{ack ? "Acknowledged." : ""}</p>
      {onAcknowledge && !ack && <button type="button" className={cn(smallBtn, "w-full border border-border")} onClick={() => { setAck(true); onAcknowledge(); }}>Acknowledge review</button>}
    </section>
  );
}

export { ReviewScoreCard };
