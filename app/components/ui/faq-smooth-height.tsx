"use client";

import * as React from "react";

const qa = [["Is it free?", "Yes, free to copy and use in any project you like."], ["Can I edit it?", "Yes, it is plain code you own."]];

export default function FaqSmoothHeight() {
  const [open, setOpen] = React.useState<number | null>(null);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="space-y-2">
          {qa.map(([q, a], i) => (
            <div key={q} className="rounded-md border border-border bg-card p-3">
              <button type="button" aria-expanded={open === i} aria-controls={`fsh-${i}`} onClick={() => setOpen(open === i ? null : i)} className="text-left text-sm font-medium break-words">{q}</button>
              <div id={`fsh-${i}`} className={`grid transition-[grid-template-rows,opacity] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none ${open === i ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                <div className="overflow-hidden"><p className="pt-1 text-xs text-muted-foreground break-words">{a}</p></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
