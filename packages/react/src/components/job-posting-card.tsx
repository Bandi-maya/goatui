"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { card, smallBtn } from "../lib/status-kit";

export type PostingStatus = "draft" | "open" | "paused" | "closed";
export interface JobPostingCardProps {
  title: string;
  team?: string;
  location?: string;
  applicants: number;
  inReview?: number;
  status?: PostingStatus;
  onStatusChange?: (status: PostingStatus) => void;
  className?: string;
}

const words: Record<PostingStatus, string> = { draft: "Draft", open: "Open", paused: "Paused", closed: "Closed" };

/** Summary of one opening: counts, status in words and the next sensible action (publish, pause, resume, reopen). */
function JobPostingCard({ title, team, location, applicants, inReview = 0, status = "draft", onStatusChange, className }: JobPostingCardProps) {
  const [st, setSt] = React.useState(status);
  React.useEffect(() => setSt(status), [status]);
  const go = (n: PostingStatus) => { setSt(n); onStatusChange?.(n); };
  return (
    <section aria-label={`Job posting: ${title}`} className={cn(card, "w-full max-w-md space-y-3", className)}>
      <header className="flex items-start justify-between gap-2"><div><h3 className="text-sm font-semibold text-foreground">{title}</h3><p className="text-xs text-muted-foreground">{[team, location].filter(Boolean).join(", ")}</p></div>
        <span role="status" className={cn("rounded-full px-2 py-0.5 text-xs font-medium", st === "open" ? "bg-success text-background" : st === "closed" ? "bg-muted text-muted-foreground" : "bg-warning text-background")}>{words[st]}</span></header>
      <dl className="grid grid-cols-2 gap-2 text-sm"><div><dt className="text-xs text-muted-foreground">Applicants</dt><dd className="text-xl font-semibold tabular-nums text-foreground">{applicants}</dd></div><div><dt className="text-xs text-muted-foreground">In review</dt><dd className="text-xl font-semibold tabular-nums text-foreground">{inReview}</dd></div></dl>
      <div className="flex gap-2">
        {st === "draft" && <button type="button" className={cn(smallBtn, "bg-primary text-primary-foreground hover:bg-primary")} onClick={() => go("open")}>Publish</button>}
        {st === "open" && <><button type="button" className={cn(smallBtn, "border border-border")} onClick={() => go("paused")}>Pause</button><button type="button" className={cn(smallBtn, "border border-border")} onClick={() => go("closed")}>Close</button></>}
        {st === "paused" && <button type="button" className={cn(smallBtn, "bg-primary text-primary-foreground hover:bg-primary")} onClick={() => go("open")}>Resume</button>}
        {st === "closed" && <button type="button" className={cn(smallBtn, "border border-border")} onClick={() => go("open")}>Reopen</button>}
      </div>
    </section>
  );
}

export { JobPostingCard };
