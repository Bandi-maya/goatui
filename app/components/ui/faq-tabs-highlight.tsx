"use client";

import * as React from "react";

const FAQS = [
  ["Do components support dark mode?", "Yes, they read the same theme variables in both modes."],
  ["Can I use my own colours?", "Change the theme variables once and every component follows."],
  ["Are the components accessible?", "They use real buttons, labels and focus rings, and respect reduced motion."],
  ["Does it need JavaScript?", "Interactive ones use React state. Static ones are plain markup."],
];

function mark(text: string, term: string) {
  const t = term.trim();
  if (!t) return text;
  const i = text.toLowerCase().indexOf(t.toLowerCase());
  if (i < 0) return text;
  return (<>{text.slice(0, i)}<mark className="rounded bg-primary/20 px-0.5 text-foreground">{text.slice(i, i + t.length)}</mark>{text.slice(i + t.length)}</>);
}

export default function FaqTabsHighlight() {
  const [term, setTerm] = React.useState("");
  const list = FAQS.filter(([q, a]) => (q + a).toLowerCase().includes(term.trim().toLowerCase()));
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-2xl px-3 py-6 @xl:px-6 @xl:py-10">
        <h2 className="break-words text-balance text-xl font-semibold tracking-tight @sm:text-2xl @xl:text-3xl">Find an answer</h2>
        <label htmlFor="faq-hl" className="sr-only">Filter questions</label>
        <input id="faq-hl" type="search" value={term} onChange={(e) => setTerm(e.target.value)} placeholder="Type a word" className="mt-4 min-h-11 w-full rounded-md border border-input bg-card px-4 text-base outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring @xl:text-sm" />
        <ul className="mt-3 space-y-3" aria-live="polite">
          {list.map(([q, a]) => (
            <li key={q} className="rounded-md border border-border bg-card p-3.5 @xl:p-4">
              <p className="text-sm font-medium">{mark(q, term)}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{mark(a, term)}</p>
            </li>
          ))}
          {list.length === 0 && <li className="py-4 text-sm text-muted-foreground">No match for &ldquo;{term}&rdquo;.</li>}
        </ul>
      </div>
    </section>
  );
}
