"use client";

import { HugeiconsIcon } from "@hugeicons/react";
import { ChevronRightIcon } from "@hugeicons/core-free-icons";

const LINKS = [["Read the docs", "Setup, theming and usage."], ["Browse the gallery", "Every component with live preview."], ["View changelog", "What changed and when."]];

export default function CtaLinks() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-xl px-3 py-6 @xl:px-6 @xl:py-10">
        <h2 className="break-words text-xl font-semibold tracking-tight @xl:text-2xl">Where to next</h2>
        <ul className="mt-3 divide-y divide-border border-y border-border">
          {LINKS.map(([t, d]) => (
            <li key={t}>
              <a href="#" className="group flex min-h-14 items-center justify-between gap-3 py-3 transition-colors">
                <span className="min-w-0">
                  <span className="block text-sm font-medium">{t}</span>
                  <span className="block text-xs text-muted-foreground">{d}</span>
                </span>
                <HugeiconsIcon icon={ChevronRightIcon} size={18} className="shrink-0 text-muted-foreground transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
