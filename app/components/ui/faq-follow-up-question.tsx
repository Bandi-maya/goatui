"use client";

import * as React from "react";

export default function FaqFollowUpQuestion() {
  const [open, setOpen] = React.useState(false);
  const [more, setMore] = React.useState(false);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3">
          <button type="button" aria-expanded={open} onClick={() => { setOpen((v) => !v); setMore(false); }} className="text-left text-sm font-medium break-words">Is it free?</button>
          {open && (
            <div className="animate-in fade-in duration-200 motion-reduce:animate-none">
              <p className="mt-1 text-xs text-muted-foreground break-words">Yes, free to copy.</p>
              <button type="button" aria-expanded={more} onClick={() => setMore((v) => !v)} className="mt-2 min-h-8 max-w-full rounded-lg border border-border px-3 py-1 text-left text-xs break-words transition-transform duration-150 active:scale-[0.97] motion-reduce:transition-none">Can I use it at work?</button>
              {more && <p className="mt-1 text-xs text-muted-foreground break-words animate-in fade-in duration-200 motion-reduce:animate-none">Yes, in any project.</p>}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
