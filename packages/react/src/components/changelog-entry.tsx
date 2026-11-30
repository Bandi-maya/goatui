"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type ChangeKind = "added" | "changed" | "fixed" | "removed" | "security";
export interface ChangeItem { kind: ChangeKind; text: string }

export interface ChangelogEntryProps extends React.HTMLAttributes<HTMLElement> {
  version: string;
  date: string;
  changes: ChangeItem[];
  /** Marks the newest release. */
  latest?: boolean;
}

const tone: Record<ChangeKind, string> = { added: "bg-emerald-500/15 text-emerald-500", changed: "bg-sky-500/15 text-sky-500", fixed: "bg-amber-500/15 text-amber-500", removed: "bg-destructive/15 text-destructive", security: "bg-destructive/15 text-destructive" };

/** One release in a changelog: version, date, a Latest pill, and changes grouped by kind with colored labels. */
const ChangelogEntry = React.forwardRef<HTMLElement, ChangelogEntryProps>(({ version, date, changes, latest, className, ...props }, ref) => {
  const kinds = Array.from(new Set(changes.map((c) => c.kind)));
  return (
    <article ref={ref} className={cn("w-[34rem] max-w-full rounded-2xl border border-border bg-card p-4", className)} {...props}>
      <header className="flex flex-wrap items-baseline gap-x-3 gap-y-1"><h3 className="m-0 font-mono text-base font-semibold text-foreground">{version}</h3><time className="text-sm text-muted-foreground">{date}</time>{latest && <span className="rounded-full bg-primary px-2.5 py-0.5 text-xs font-medium text-primary-foreground">Latest</span>}</header>
      {kinds.map((k) => (
        <section key={k} className="mt-3"><h4 className={cn("m-0 mb-1 inline-block rounded-full px-2.5 py-0.5 text-xs font-medium capitalize", tone[k])}>{k}</h4>
          <ul className="m-0 list-disc pl-5 text-sm leading-6 text-foreground">{changes.filter((c) => c.kind === k).map((c, i) => <li key={i}>{c.text}</li>)}</ul></section>
      ))}
    </article>
  );
});
ChangelogEntry.displayName = "ChangelogEntry";

export { ChangelogEntry };
