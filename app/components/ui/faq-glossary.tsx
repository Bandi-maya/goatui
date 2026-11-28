"use client";

import * as React from "react";

const TERMS: [string, string][] = [
  ["Registry", "The list of components you can copy."],
  ["Theme variable", "A CSS variable that sets a colour or radius."],
  ["Container query", "A rule that responds to a parent's width, not the screen."],
  ["Variant", "A named visual option of one component."],
];

export default function FaqGlossary() {
  const [open, setOpen] = React.useState<string | null>(null);
  const sorted = [...TERMS].sort((a, b) => a[0].localeCompare(b[0]));
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-xl px-3 py-6 @xl:px-6 @xl:py-10">
        <h2 className="break-words text-xl font-semibold tracking-tight @xl:text-2xl">Glossary</h2>
        <dl className="mt-3 divide-y divide-border border-y border-border">
          {sorted.map(([t, d]) => (
            <div key={t}>
              <dt>
                <button type="button" aria-expanded={open === t} onClick={() => setOpen(open === t ? null : t)} className="flex min-h-12 w-full items-center gap-3 text-left text-sm font-medium">
                  <span aria-hidden className="grid size-7 shrink-0 place-items-center rounded-md bg-secondary text-xs">{t[0]}</span>
                  <span className="min-w-0 flex-1">{t}</span>
                </button>
              </dt>
              <dd className="grid transition-[grid-template-rows,opacity] duration-200 motion-reduce:transition-none" style={{ gridTemplateRows: open === t ? "1fr" : "0fr", opacity: open === t ? 1 : 0, transitionTimingFunction: "cubic-bezier(0.23,1,0.32,1)" }}>
                <p className="overflow-hidden pl-10 text-sm text-muted-foreground"><span className="block pb-3">{d}</span></p>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
