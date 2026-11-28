"use client";

import * as React from "react";

const keys = ["Product news", "Weekly digest"];

export default function CtaSaveWhenChanged() {
  const [saved, setSaved] = React.useState<string[]>(["Weekly digest"]);
  const [draft, setDraft] = React.useState<string[]>(["Weekly digest"]);
  const dirty = draft.slice().sort().join() !== saved.slice().sort().join();
  const toggle = (k: string) => setDraft((d) => (d.includes(k) ? d.filter((x) => x !== k) : [...d, k]));
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <ul className="space-y-1">
            {keys.map((k) => {
              const on = draft.includes(k);
              return (
                <li key={k}>
                  <button type="button" role="switch" aria-checked={on} onClick={() => toggle(k)} className="flex min-h-8 w-full items-center gap-2 text-left text-xs transition-transform duration-150 active:scale-[0.98] motion-reduce:transition-none">
                    <span aria-hidden className={`relative h-5 w-9 shrink-0 rounded-full border transition-colors duration-150 motion-reduce:transition-none ${on ? "border-transparent bg-primary" : "border-border bg-muted"}`}>
                      <span className={`absolute top-0.5 left-0.5 size-3.5 rounded-full bg-background shadow-sm transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none ${on ? "translate-x-4" : ""}`} />
                    </span>
                    <span className="break-words">{k}</span>
                  </button>
                </li>
              );
            })}
          </ul>
          <button type="button" disabled={!dirty} onClick={() => setSaved(draft)} className="mt-2 min-h-8 whitespace-nowrap rounded-lg bg-primary px-3 text-sm text-primary-foreground transition-[opacity,transform] duration-150 active:scale-[0.97] disabled:opacity-40 disabled:active:scale-100 motion-reduce:transition-none">Save</button>
          <p role="status" className="mt-1 text-xs text-muted-foreground break-words">{dirty ? "Unsaved changes." : "All saved."}</p>
        </div>
      </div>
    </section>
  );
}
