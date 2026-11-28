"use client";

import * as React from "react";

const qa = [
  { q: "Can I use it offline?", a: "Yes. Everything runs in the browser.", isNew: true },
  { q: "Is dark mode supported?", a: "Yes. Colours follow the theme.", isNew: true },
  { q: "How do I install it?", a: "Copy the file and import it.", isNew: false },
];

export default function FaqNewBadge() {
  const [open, setOpen] = React.useState<string | null>(null);
  const [seen, setSeen] = React.useState<string[]>([]);
  const pick = (q: string) => {
    setOpen(open === q ? null : q);
    setSeen((s) => (s.includes(q) ? s : [...s, q]));
  };
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <ul className="space-y-2">
          {qa.map((x) => (
            <li key={x.q} className="rounded-md border border-border bg-card">
              <button type="button" aria-expanded={open === x.q} onClick={() => pick(x.q)} className="flex w-full flex-wrap items-center gap-x-2 gap-y-1 p-2 text-left text-sm transition-transform duration-150 active:scale-[0.98] motion-reduce:transition-none @xl:p-3">
                <span className="break-words">{x.q}</span>
                {x.isNew && !seen.includes(x.q) && <span className="rounded-md bg-primary px-1.5 text-xs text-primary-foreground">New</span>}
              </button>
              {open === x.q && <p className="px-2 pb-2 text-sm text-muted-foreground break-words animate-in fade-in duration-200 motion-reduce:animate-none @xl:px-3 @xl:pb-3">{x.a}</p>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
