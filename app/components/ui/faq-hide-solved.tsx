"use client";

import { useState } from "react";

const Q = ["Reset my password", "Change my plan", "Export my data", "Add a teammate"];

export default function FaqHideSolved() {
  const [done, setDone] = useState<string[]>([]);
  const [hide, setHide] = useState(false);
  const toggle = (q: string) => setDone(done.includes(q) ? done.filter((x) => x !== q) : [...done, q]);
  const shown = Q.filter((q) => !(hide && done.includes(q)));
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4">
          <ul className="space-y-2" aria-live="polite">
            {shown.map((q) => (
              <li key={q}>
                <label className="flex cursor-pointer items-start gap-2 text-sm">
                  <input type="checkbox" checked={done.includes(q)} onChange={() => toggle(q)} className="mt-0.5 size-4 shrink-0 accent-[hsl(var(--primary))]" />
                  <span className={`break-words ${done.includes(q) ? "text-muted-foreground line-through" : ""}`}>{q}</span>
                </label>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-border pt-3">
            <span className="whitespace-nowrap text-xs text-muted-foreground tabular-nums">{done.length} of {Q.length} solved</span>
            <button type="button" aria-pressed={hide} onClick={() => setHide(!hide)} className="rounded-md border border-border px-2.5 py-1.5 text-xs transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none">{hide ? "Show solved" : "Hide solved"}</button>
          </div>
        </div>
      </div>
    </section>
  );
}
