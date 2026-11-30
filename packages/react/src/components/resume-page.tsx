"use client";

import * as React from "react";
import { paper } from "../lib/doc-kit";
import { cn } from "../lib/utils";

export interface ResumeEntry {
  id: string;
  title: string;
  org?: string;
  period?: string;
  bullets?: readonly string[];
}

export interface ResumeSection {
  heading: string;
  entries: readonly ResumeEntry[];
}

export interface ResumePageProps {
  name: string;
  headline?: string;
  /** Contact items such as email, phone and city. */
  contact?: readonly string[];
  summary?: string;
  sections: readonly ResumeSection[];
  /** Skills shown as a plain list. */
  skills?: readonly string[];
  className?: string;
}

/** One-page resume with headed sections. Prints cleanly on one page. */
function ResumePage({ name, headline, contact = [], summary, sections, skills = [], className }: ResumePageProps) {
  return (
    <article aria-label={`Resume of ${name}`} className={cn("mx-auto w-full max-w-2xl rounded-lg p-8", paper, className)}>
      <header className="border-b border-border pb-4">
        <h1 className="text-3xl font-bold">{name}</h1>
        {headline && <p className="text-muted-foreground">{headline}</p>}
        {contact.length > 0 && <ul className="mt-2 flex flex-wrap gap-x-4 text-sm text-muted-foreground">{contact.map((c) => <li key={c}>{c}</li>)}</ul>}
      </header>
      {summary && <p className="mt-4 text-sm">{summary}</p>}
      {sections.map((s) => (
        <section key={s.heading} className="mt-5">
          <h2 className="text-sm font-bold tracking-wide text-muted-foreground uppercase">{s.heading}</h2>
          <ul className="mt-2 space-y-3">
            {s.entries.map((e) => (
              <li key={e.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-2"><h3 className="font-semibold">{e.title}{e.org && <span className="font-normal text-muted-foreground">, {e.org}</span>}</h3>{e.period && <span className="text-sm text-muted-foreground">{e.period}</span>}</div>
                {e.bullets && <ul className="mt-1 list-disc pl-5 text-sm">{e.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
              </li>
            ))}
          </ul>
        </section>
      ))}
      {skills.length > 0 && <section className="mt-5"><h2 className="text-sm font-bold tracking-wide text-muted-foreground uppercase">Skills</h2><p className="mt-1 text-sm">{skills.join(", ")}</p></section>}
    </article>
  );
}

export { ResumePage };
