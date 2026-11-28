"use client";

import * as React from "react";

const qs = ["How do I install it?", "Is it free?", "Can I self-host?", "Is dark mode supported?"];

export default function FaqSearchDialog() {
  const ref = React.useRef<HTMLDialogElement>(null);
  const [v, setV] = React.useState("");
  const hits = qs.filter((q) => q.toLowerCase().includes(v.trim().toLowerCase()));
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <p className="text-sm font-medium break-words">Looking for something?</p>
          <button type="button" onClick={() => ref.current?.showModal()} className="mt-2 min-h-8 whitespace-nowrap rounded-lg border border-border px-3 text-xs transition-transform duration-150 active:scale-[0.97] motion-reduce:transition-none">Search</button>
          <dialog ref={ref} aria-label="Search questions" onClick={(e) => { if (e.target === ref.current) ref.current?.close(); }} className="m-auto mt-8 w-[min(20rem,calc(100vw-2rem))] rounded-md border border-border bg-background p-3 text-foreground backdrop:bg-foreground/30">
            <label htmlFor="faq-sd" className="sr-only">Search</label>
            <input id="faq-sd" autoFocus value={v} onChange={(e) => setV(e.target.value)} placeholder="Search" className="w-full min-w-0 rounded-lg border border-border bg-background px-2 py-1.5 text-xs" />
            <ul className="mt-2 space-y-1">
              {hits.map((q) => <li key={q} className="rounded-md px-2 py-1.5 text-xs break-words hover:bg-muted">{q}</li>)}
              {hits.length === 0 && <li className="px-2 py-1.5 text-xs text-muted-foreground">No matches.</li>}
            </ul>
            <button type="button" onClick={() => ref.current?.close()} className="mt-2 min-h-8 whitespace-nowrap rounded-lg border border-border px-3 text-xs transition-transform duration-150 active:scale-[0.97] motion-reduce:transition-none">Close</button>
          </dialog>
        </div>
      </div>
    </section>
  );
}
