"use client";

import * as React from "react";

export default function FaqTechnicalToggle() {
  const [tech, setTech] = React.useState(false);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <p className="text-sm font-medium break-words">How is my data stored?</p>
          <p className="mt-1 text-sm text-muted-foreground break-words">It is encrypted and kept in your region.</p>
          {tech && <p className="mt-1 text-sm text-muted-foreground break-words animate-in fade-in duration-200 motion-reduce:animate-none">AES-256 at rest, TLS 1.3 in transit.</p>}
          <button type="button" role="switch" aria-checked={tech} onClick={() => setTech(!tech)} className="mt-2 flex min-h-8 items-center gap-2 text-left text-xs transition-transform duration-150 active:scale-[0.98] motion-reduce:transition-none">
            <span aria-hidden className={`relative h-5 w-9 shrink-0 rounded-full border transition-colors duration-150 motion-reduce:transition-none ${tech ? "border-transparent bg-primary" : "border-border bg-muted"}`}>
              <span className={`absolute top-0.5 left-0.5 size-3.5 rounded-full bg-background shadow-sm transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none ${tech ? "translate-x-4" : ""}`} />
            </span>
            <span>Technical details</span>
          </button>
        </div>
      </div>
    </section>
  );
}
