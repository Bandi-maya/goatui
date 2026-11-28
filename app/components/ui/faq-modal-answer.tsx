"use client";

import * as React from "react";

const QS = [
  ["Can I get a refund?", "Yes, within 30 days of purchase."],
  ["Is there a free plan?", "Yes, with limits on projects."],
];

export default function FaqModalAnswer() {
  const ref = React.useRef<HTMLDialogElement>(null);
  const [i, setI] = React.useState(0);
  const b = "rounded-md border border-border px-3 py-1.5 text-xs transition-transform duration-150 active:scale-[0.97] motion-reduce:transition-none";
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-xl px-3 py-6 @xl:px-6 @xl:py-10">
        <ul className="divide-y divide-border rounded-md border border-border bg-card">
          {QS.map(([q], k) => (
            <li key={q}>
              <button
                type="button"
                onClick={() => { setI(k); ref.current?.showModal(); }}
                className="w-full px-4 py-3 text-left text-sm transition-transform duration-150 active:scale-[0.99] motion-reduce:transition-none"
              >
                {q}
              </button>
            </li>
          ))}
        </ul>
        <dialog ref={ref} className="m-auto w-max max-w-[calc(100vw-2rem)] rounded-md border border-border bg-background p-4 text-foreground backdrop:bg-foreground/30">
          <p className="text-sm font-medium break-words">{QS[i][0]}</p>
          <p className="mt-1 text-sm text-muted-foreground break-words">{QS[i][1]}</p>
          <button type="button" onClick={() => ref.current?.close()} className={`mt-3 ${b}`}>Close</button>
        </dialog>
      </div>
    </section>
  );
}
