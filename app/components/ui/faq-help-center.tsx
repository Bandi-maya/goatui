"use client";

import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ChevronRightIcon } from "@hugeicons/core-free-icons";

const topics = [
  ["Getting started", "Install, copy and paste."],
  ["Theming", "Colours, fonts and radius."],
  ["Accessibility", "Keyboard and screen readers."],
];

export default function FaqHelpCenter() {
  const [sel, setSel] = React.useState<string | null>(null);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <ul className="divide-y divide-border rounded-md border border-border bg-card">
          {topics.map(([t, d]) => (
            <li key={t}>
              <button type="button" onClick={() => setSel(t)} className="flex min-h-14 w-full items-center gap-3 px-3 py-2 text-left transition-colors duration-150 hover:bg-secondary active:scale-[0.99] @xl:px-4">
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-medium break-words">{t}</span>
                  <span className="block text-xs text-muted-foreground break-words">{d}</span>
                </span>
                <HugeiconsIcon icon={ChevronRightIcon} size={16} className="shrink-0 text-muted-foreground" />
              </button>
            </li>
          ))}
        </ul>
        <p role="status" className="mt-2 min-h-4 text-xs text-muted-foreground break-words">{sel ? `Opening ${sel}.` : ""}</p>
      </div>
    </section>
  );
}
