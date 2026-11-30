"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CompareCandidate { id: string; name: string; /** One value per criterion, in order. */ values: readonly string[]; score?: number }
export interface CandidateCompareRowProps {
  candidates: readonly CompareCandidate[];
  criteria: readonly string[];
  /** id of the highlighted candidate */
  selectedId?: string;
  onSelect?: (id: string) => void;
  className?: string;
}

/** Candidates side by side. Criteria are rows, people are columns; the top score is named, and each column has a Shortlist toggle. */
function CandidateCompareRow({ candidates, criteria, selectedId, onSelect, className }: CandidateCompareRowProps) {
  const [inner, setInner] = React.useState<string | undefined>(selectedId);
  React.useEffect(() => setInner(selectedId), [selectedId]);
  const top = Math.max(...candidates.map((c) => c.score ?? -Infinity));
  return (
    <div className={cn("w-full overflow-x-auto rounded-2xl border border-border bg-card text-card-foreground", className)}>
      <table className="w-full min-w-[26rem] border-collapse text-sm">
        <caption className="sr-only">Candidate comparison</caption>
        <thead><tr className="border-b border-border"><td />{candidates.map((c) => <th key={c.id} scope="col" className="p-3 text-left font-semibold text-foreground">{c.name}{c.score !== undefined && c.score === top && <span className="ml-2 text-xs font-normal text-success">Top score</span>}</th>)}</tr></thead>
        <tbody>
          {criteria.map((k, i) => <tr key={k} className="border-b border-border"><th scope="row" className="p-3 text-left text-xs font-medium text-muted-foreground">{k}</th>{candidates.map((c) => <td key={c.id} className="p-3 text-foreground">{c.values[i] ?? "n/a"}</td>)}</tr>)}
          <tr><th scope="row" className="p-3 text-left text-xs font-medium text-muted-foreground">Decision</th>{candidates.map((c) => <td key={c.id} className="p-2"><button type="button" aria-pressed={inner === c.id} aria-label={`Shortlist ${c.name}`} onClick={() => { setInner(c.id); onSelect?.(c.id); }} className={cn("min-h-11 rounded-lg border px-3 text-sm transition-[transform,background-color] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none", inner === c.id ? "border-primary bg-primary text-primary-foreground" : "border-border hover:bg-muted")}>{inner === c.id ? "Shortlisted" : "Shortlist"}</button></td>)}</tr>
        </tbody>
      </table>
    </div>
  );
}

export { CandidateCompareRow };
