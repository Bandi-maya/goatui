"use client";

import * as React from "react";

const qa = [
  ["Is it free?", "Yes, every component is free."],
  ["Can I edit it?", "Yes. It is plain TSX."],
  ["Does it need setup?", "No. Copy and paste."],
];

export default function FaqPinAnswer() {
  const [open, setOpen] = React.useState<string[]>([]);
  const [pinned, setPinned] = React.useState<string[]>([]);
  const toggle = (q: string) => {
    if (open.includes(q)) {
      setOpen(open.filter((x) => x !== q));
    } else {
      setOpen([...open.filter((x) => pinned.includes(x)), q]);
    }
  };
  const pin = (q: string) => setPinned(pinned.includes(q) ? pinned.filter((x) => x !== q) : [...pinned, q]);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <ul className="space-y-2">
          {qa.map(([q, a]) => {
            const o = open.includes(q);
            return (
              <li key={q} className="rounded-md border border-border bg-card p-2 @xl:p-3">
                <button type="button" aria-expanded={o} onClick={() => toggle(q)} className="w-full text-left text-sm break-words transition-transform duration-150 active:scale-[0.98] motion-reduce:transition-none">{q}</button>
                {o && (
                  <div className="mt-1 animate-in fade-in duration-200 motion-reduce:animate-none">
                    <p className="text-sm text-muted-foreground break-words">{a}</p>
                    <button type="button" aria-pressed={pinned.includes(q)} onClick={() => pin(q)} className="mt-1 min-h-8 whitespace-nowrap rounded-lg border border-border px-3 text-xs transition-transform duration-150 active:scale-[0.97] motion-reduce:transition-none">{pinned.includes(q) ? "Unpin" : "Keep open"}</button>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
