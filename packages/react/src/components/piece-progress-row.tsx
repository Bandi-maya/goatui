"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type SectionLevel = "new" | "learning" | "solid";

export interface PieceSection {
  /** Section name, for example Bars 1 to 8. */
  label: string;
  level: SectionLevel;
}

export interface PieceProgressRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  piece: string;
  composer: string;
  sections: readonly PieceSection[];
}

const L: Record<SectionLevel, string> = { new: "New", learning: "Learning", solid: "Solid" };

/** A piece progress row. The piece and composer, one segment per section (hollow for new, dashed for learning, solid for solid), a count in words (3 of 5 sections solid) and a list that names each section's level. */
const PieceProgressRow = React.forwardRef<HTMLDivElement, PieceProgressRowProps>(({ piece, composer, sections, className, ...props }, ref) => {
  const solid = sections.filter((s) => s.level === "solid").length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card p-3", className)} {...props}>
      <p className="break-words text-sm font-semibold text-foreground">{piece}</p>
      <p className="text-xs text-muted-foreground">{composer}</p>
      <ol className="mt-2 flex gap-1" aria-label="Sections">
        {sections.map((s) => <li key={s.label} aria-label={`${s.label}: ${L[s.level]}`} className={cn("h-3 flex-1 rounded-sm border-2 border-foreground", s.level === "solid" && "bg-foreground", s.level === "learning" && "border-dashed bg-muted")} />)}
      </ol>
      <p role="status" className="mt-1 text-xs font-semibold tabular-nums text-foreground">{solid === sections.length && sections.length > 0 ? "Every section solid" : `${solid} of ${sections.length} sections solid`}</p>
      <ul className="mt-1 flex flex-wrap gap-x-3 text-xs text-muted-foreground">{sections.filter((s) => s.level !== "solid").map((s) => <li key={s.label}>{s.label}: {L[s.level]}</li>)}</ul>
    </div>
  );
});
PieceProgressRow.displayName = "PieceProgressRow";

export { PieceProgressRow };
