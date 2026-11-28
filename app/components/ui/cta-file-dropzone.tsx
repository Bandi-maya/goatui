"use client";

import { useState } from "react";
import { Add01Icon, Cancel01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

const POOL = ["brief.pdf", "logo.svg", "notes.txt"];

export default function CtaFileDropzone() {
  const [files, setFiles] = useState<string[]>([]);
  const next = POOL.find((f) => !files.includes(f));
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-dashed border-border bg-card p-4 text-center">
          <p className="text-sm font-medium">Attach files</p>
          <p className="mt-0.5 text-xs text-muted-foreground">Up to 3 files</p>
          <button
            type="button"
            disabled={!next}
            onClick={() => next && setFiles([...files, next])}
            className="mt-3 inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-sm text-primary-foreground transition-[transform,opacity] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] disabled:opacity-50 motion-reduce:transition-none"
          >
            <HugeiconsIcon icon={Add01Icon} size={16} />
            Add file
          </button>
        </div>
        {files.length > 0 && (
          <ul className="mt-3 divide-y divide-border rounded-md border border-border bg-card">
            {files.map((f) => (
              <li key={f} className="flex items-center justify-between gap-2 px-3 py-2 text-sm">
                <span className="min-w-0 break-words">{f}</span>
                <button
                  type="button"
                  aria-label={`Remove ${f}`}
                  onClick={() => setFiles(files.filter((x) => x !== f))}
                  className="flex size-6 shrink-0 items-center justify-center rounded-md transition-transform duration-200 active:scale-[0.97] motion-reduce:transition-none"
                >
                  <HugeiconsIcon icon={Cancel01Icon} size={14} />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
