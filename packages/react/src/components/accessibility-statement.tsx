"use client";

import * as React from "react";
import { card } from "../lib/status-kit";
import { cn } from "../lib/utils";

export interface KnownIssue {
  id: string;
  description: string;
  workaround?: string;
}

export interface AccessibilityStatementProps {
  /** Standard targeted, for example "WCAG 2.2 AA". */
  standard: string;
  /** Conformance level in words: full, partial or none. */
  conformance: "full" | "partial" | "none";
  /** Date of the last review as display text. */
  reviewed: string;
  issues?: readonly KnownIssue[];
  /** Contact for feedback. */
  contactEmail: string;
  className?: string;
}

const words = { full: "Fully conforms", partial: "Partially conforms", none: "Does not yet conform" };

/** Accessibility statement block: standard, conformance, known issues with workarounds, and a feedback contact. */
function AccessibilityStatement({ standard, conformance, reviewed, issues = [], contactEmail, className }: AccessibilityStatementProps) {
  return (
    <section aria-label="Accessibility statement" className={cn(card, "w-full max-w-2xl", className)}>
      <h3 className="text-base font-semibold">Accessibility statement</h3>
      <p className="mt-1 text-sm">We aim to meet <strong>{standard}</strong>. Status: <strong>{words[conformance]}</strong>. Last reviewed {reviewed}.</p>
      {issues.length > 0 && <><h4 className="mt-3 text-sm font-semibold">Known issues</h4><ul className="mt-1 space-y-2 text-sm">{issues.map((i) => <li key={i.id}>{i.description}{i.workaround && <span className="block text-muted-foreground">Workaround: {i.workaround}</span>}</li>)}</ul></>}
      <p className="mt-3 text-sm">Found a barrier? Write to <a href={`mailto:${contactEmail}`} className="font-medium underline underline-offset-4">{contactEmail}</a>.</p>
    </section>
  );
}

export { AccessibilityStatement };
