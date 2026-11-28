"use client";

import { useState } from "react";

const QS = [
  ["Can I pause my plan?", 14],
  ["Is there an API?", 9],
] as const;

export default function FaqMeToo() {
  const [on, setOn] = useState<string[]>([]);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-xl px-3 py-6 @xl:px-6 @xl:py-10">
        <ul className="divide-y divide-border rounded-md border border-border bg-card">
          {QS.map(([q, n]) => {
            const me = on.includes(q);
            return (
              <li key={q} className="px-4 py-3">
                <p className="text-sm font-medium break-words">{q}</p>
                <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5">
                  <button
                    type="button"
                    aria-pressed={me}
                    onClick={() => setOn(me ? on.filter((x) => x !== q) : [...on, q])}
                    className={`rounded-md border px-2.5 py-1.5 text-left text-xs transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none ${me ? "border-primary bg-primary text-primary-foreground" : "border-border"}`}
                  >
                    Me too
                  </button>
                  <span className="text-xs tabular-nums text-muted-foreground">{n + (me ? 1 : 0)} asked</span>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
