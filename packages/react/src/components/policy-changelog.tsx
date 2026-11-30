"use client";

import * as React from "react";
import { card } from "../lib/status-kit";
import { cn } from "../lib/utils";

export interface PolicyVersion {
  version: string;
  date: string;
  summary: string;
  /** Individual changes in this version. */
  changes?: readonly string[];
}

export interface PolicyChangelogProps {
  /** Versions, newest first. */
  versions: readonly PolicyVersion[];
  /** Version the person last accepted. Newer ones are marked New. */
  acceptedVersion?: string;
  className?: string;
}

/** Policy version history. Each version expands to its changes; versions newer than the accepted one are marked New. */
function PolicyChangelog({ versions, acceptedVersion, className }: PolicyChangelogProps) {
  const [open, setOpen] = React.useState<string | null>(versions[0]?.version ?? null);
  const accIdx = acceptedVersion ? versions.findIndex((v) => v.version === acceptedVersion) : -1;
  const uid = React.useId();
  return (
    <section aria-label="Policy changelog" className={cn(card, "w-full max-w-xl", className)}>
      <h3 className="text-base font-semibold">What changed</h3>
      <ul className="mt-2 divide-y divide-border">
        {versions.map((v, i) => {
          const isOpen = open === v.version;
          const isNew = acceptedVersion !== undefined && (accIdx < 0 || i < accIdx);
          return (
            <li key={v.version}>
              <h4><button type="button" aria-expanded={isOpen} aria-controls={`${uid}-${v.version}`} onClick={() => setOpen(isOpen ? null : v.version)} className="flex min-h-11 w-full items-center justify-between gap-2 rounded-lg text-left text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><span><strong>Version {v.version}</strong> <span className="text-muted-foreground">{v.date}</span></span>{isNew && <span className="rounded-full bg-primary px-2 py-0.5 text-xs font-semibold text-primary-foreground">New</span>}</button></h4>
              <div id={`${uid}-${v.version}`} hidden={!isOpen} className="pb-2 text-sm"><p>{v.summary}</p>{v.changes && <ul className="mt-1 list-disc pl-5 text-muted-foreground">{v.changes.map((c) => <li key={c}>{c}</li>)}</ul>}</div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export { PolicyChangelog };
