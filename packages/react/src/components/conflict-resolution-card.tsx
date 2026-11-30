"use client";

import * as React from "react";
import { card, smallBtn } from "../lib/status-kit";
import { cn } from "../lib/utils";

export interface ConflictVersion {
  /** Who or where this version came from. */
  source: string;
  modified: string;
  content: string;
}

export interface ConflictResolutionCardProps {
  title: string;
  mine: ConflictVersion;
  theirs: ConflictVersion;
  /** Called with the chosen side and its content. */
  onResolve?: (choice: "mine" | "theirs", content: string) => void;
  className?: string;
}

/** Two versions of the same item side by side. Pick one; the card then shows which you kept. */
function ConflictResolutionCard({ title, mine, theirs, onResolve, className }: ConflictResolutionCardProps) {
  const [picked, setPicked] = React.useState<"mine" | "theirs" | null>(null);
  const uid = React.useId();
  const pick = (c: "mine" | "theirs") => { setPicked(c); onResolve?.(c, (c === "mine" ? mine : theirs).content); };
  const side = (k: "mine" | "theirs", v: ConflictVersion, label: string) => (
    <div className={cn("rounded-xl border p-3", picked === k ? "border-primary" : "border-border")}>
      <h4 id={`${uid}-${k}`} className="text-sm font-semibold">{label}</h4>
      <p className="text-xs text-muted-foreground">{v.source}, {v.modified}</p>
      <pre className="mt-2 text-sm whitespace-pre-wrap">{v.content}</pre>
      <button type="button" aria-describedby={`${uid}-${k}`} disabled={picked !== null} onClick={() => pick(k)} className={cn(smallBtn, "mt-2 bg-primary text-primary-foreground hover:bg-primary/90")}>Keep {label.toLowerCase()}</button>
    </div>
  );
  return (
    <section aria-label={`Conflict: ${title}`} className={cn(card, "w-full max-w-2xl", className)}>
      <h3 className="text-base font-semibold">{title}</h3>
      <p className="text-sm text-muted-foreground">This item changed in two places. Choose the version to keep.</p>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">{side("mine", mine, "Your version")}{side("theirs", theirs, "Their version")}</div>
      <p role="status" className="mt-2 text-sm text-success">{picked ? `Kept ${picked === "mine" ? "your" : "their"} version.` : ""}</p>
    </section>
  );
}

export { ConflictResolutionCard };
