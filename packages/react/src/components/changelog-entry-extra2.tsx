"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ChangelogGroupsExtra2 {
  added?: string[];
  changed?: string[];
  fixed?: string[];
  removed?: string[];
}

export interface ChangelogEntryPropsExtra2 extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  version: string;
  date?: string;
  title?: string;
  groups?: ChangelogGroupsExtra2;
}

const GROUP_META: { key: keyof ChangelogGroupsExtra2; label: string; cls: string }[] = [
  { key: "added", label: "Added", cls: "bg-success/10 text-success" },
  { key: "changed", label: "Changed", cls: "bg-primary/10 text-primary" },
  { key: "fixed", label: "Fixed", cls: "bg-warning/10 text-warning" },
  { key: "removed", label: "Removed", cls: "bg-destructive/10 text-destructive" },
];

/** Migration of gallery prim Changelog: versioned changelog entry with categorized groups. */
export const ChangelogEntryExtra2 = React.forwardRef<HTMLElement, ChangelogEntryPropsExtra2>(function ChangelogEntryExtra2(
  { className, version, date, title, groups = {}, ...props }, ref
) {
  return (
    <article ref={ref} className={cn("w-full border-b border-border pb-8", className)} {...props}>
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <h3 className="text-lg font-semibold tabular-nums text-foreground">{version}</h3>
        {date && <time className="text-xs text-muted-foreground">{date}</time>}
      </div>
      {title && <p className="mt-1 text-sm text-muted-foreground">{title}</p>}
      <div className="mt-4 space-y-3">
        {GROUP_META.filter((g) => groups[g.key]?.length).map((g) => (
          <div key={g.key}>
            <span className={cn("rounded-full px-2 py-0.5 text-xs font-semibold", g.cls)}>{g.label}</span>
            <ul className="mt-2 list-disc space-y-1 ps-6 text-sm text-muted-foreground">
              {groups[g.key]!.map((item, i) => <li key={i} className="break-words">{item}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </article>
  );
});

export interface ChangelogEntryListPropsExtra2 extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  entries?: ChangelogEntryPropsExtra2[];
  title?: string;
}

/** Changelog page section: a sequence of ChangelogEntryExtra2 items. (Renamed from ChangelogList: the Feeds family owns that name.) */
export const ChangelogEntryListExtra2 = React.forwardRef<HTMLElement, ChangelogEntryListPropsExtra2>(function ChangelogEntryListExtra2(
  { className, entries = [], title = "Changelog", ...props }, ref
) {
  return (
    <section ref={ref} className={cn("w-full", className)} {...props}>
      <h2 className="mb-8 text-2xl font-semibold text-foreground sm:text-3xl">{title}</h2>
      <div className="space-y-8">
        {entries.map((e) => <ChangelogEntryExtra2 key={e.version} {...e} />)}
      </div>
    </section>
  );
});
