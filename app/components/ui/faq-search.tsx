"use client";

import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Search01Icon } from "@hugeicons/core-free-icons";

const FAQS = [
  { q: "How do I copy a component?", a: "Open it, switch to the Code tab and press Copy code." },
  { q: "Which frameworks are supported?", a: "Any React setup with Tailwind CSS, including Next.js and Vite." },
  { q: "Can I change the colours?", a: "Yes. Edit the theme variables once and every component follows." },
  { q: "Is dark mode included?", a: "Yes. All components read the same variables in light and dark." },
  { q: "Do I need an account?", a: "No account, no install, no tracking." },
];

export default function FaqSearch() {
  const [term, setTerm] = React.useState("");
  const list = FAQS.filter((f) => (f.q + f.a).toLowerCase().includes(term.trim().toLowerCase()));

  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-2xl px-3 py-6 @xl:px-6 @xl:py-10">
        <h2 className="text-balance break-words text-xl @sm:text-2xl font-semibold tracking-tight @xl:text-3xl">How can we help?</h2>
        <div className="relative mt-4">
          <HugeiconsIcon icon={Search01Icon} size={18} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <label htmlFor="faq-q" className="sr-only">Search questions</label>
          <input
            id="faq-q"
            type="search"
            value={term}
            onChange={(e) => setTerm(e.target.value)}
            placeholder="Search questions"
            className="min-h-11 w-full rounded-md border border-input bg-card pl-10 pr-4 text-base outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring @xl:text-sm"
          />
        </div>
        <ul className="mt-3 divide-y divide-border" aria-live="polite">
          {list.map((f) => (
            <li key={f.q} className="py-3.5">
              <details className="group">
                <summary className="flex min-h-10 cursor-pointer list-none items-center justify-between gap-3 text-sm font-medium marker:hidden @xl:text-base [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span aria-hidden className="text-muted-foreground transition-transform duration-200 group-open:rotate-45">+</span>
                </summary>
                <p className="mt-1 pr-6 text-sm leading-relaxed text-muted-foreground @xl:text-base">{f.a}</p>
              </details>
            </li>
          ))}
          {list.length === 0 && <li className="py-6 text-sm text-muted-foreground">Nothing matches &ldquo;{term}&rdquo;. Try a shorter word.</li>}
        </ul>
      </div>
    </section>
  );
}
