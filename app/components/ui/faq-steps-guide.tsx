"use client";

import * as React from "react";

const steps = [
  ["Pick a component", "Browse the gallery and open any component page."],
  ["Copy the code", "Use the copy button on the code block."],
  ["Paste and ship", "Drop the file into your project and import it."],
];

export default function FaqStepsGuide() {
  const [done, setDone] = React.useState(0);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <ol className="space-y-2">
          {steps.map(([t, d], i) => (
            <li key={t} className={`rounded-md border p-3 transition-colors duration-200 ${i < done ? "border-primary bg-secondary" : "border-border bg-card"}`}>
              <p className="text-sm font-medium break-words">{i + 1}. {t}</p>
              <p className="mt-0.5 text-xs text-muted-foreground break-words">{d}</p>
            </li>
          ))}
        </ol>
        <button type="button" disabled={done >= steps.length} onClick={() => setDone(done + 1)} className="mt-3 min-h-10 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-[transform,opacity] duration-150 active:scale-[0.97] disabled:opacity-50">{done >= steps.length ? "All done" : "Mark step done"}</button>
      </div>
    </section>
  );
}
