"use client";

import { HugeiconsIcon } from "@hugeicons/react";
import { Download01Icon } from "@hugeicons/core-free-icons";

const FILES = [["Figma kit", "12 MB"], ["Icon pack", "4 MB"], ["Starter template", "2 MB"]];

export default function CtaDownload() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <h2 className="break-words text-xl font-semibold tracking-tight @xl:text-2xl">Free downloads</h2>
        <ul className="mt-3 space-y-2">
          {FILES.map(([n, s]) => (
            <li key={n} className="flex items-center justify-between gap-3 rounded-md border border-border bg-card p-3">
              <div className="min-w-0">
                <p className="break-words text-sm font-medium">{n}</p>
                <p className="text-xs text-muted-foreground">{s}</p>
              </div>
              <button type="button" aria-label={`Download ${n}`} className="grid size-11 shrink-0 place-items-center rounded-lg bg-secondary transition-[transform,background-color] duration-150 hover:bg-muted active:scale-[0.95]">
                <HugeiconsIcon icon={Download01Icon} size={18} />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
