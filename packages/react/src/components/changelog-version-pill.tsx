"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ChangelogVersionPillProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "children"> {
  version: string;
  kind?: "feature" | "fix" | "breaking";
  date?: string;
}

const KIND = { feature: "New", fix: "Fix", breaking: "Breaking" } as const;

/** A version tag for a changelog entry. The change kind is written out. */
const ChangelogVersionPill = React.forwardRef<HTMLSpanElement, ChangelogVersionPillProps>(({ version, kind = "feature", date, className, ...props }, ref) => (
  <span ref={ref} className={cn("inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs text-card-foreground", className)} {...props}>
    <code className="font-mono font-bold">{version}</code>
    <span className={cn("font-semibold", kind === "breaking" ? "text-destructive" : kind === "fix" ? "text-warning" : "text-success")}>{KIND[kind]}</span>
    {date ? <span className="text-muted-foreground">{date}</span> : null}
  </span>
));
ChangelogVersionPill.displayName = "ChangelogVersionPill";

export { ChangelogVersionPill };
