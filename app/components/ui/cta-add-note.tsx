"use client";

import { useState } from "react";

export default function CtaAddNote() {
  const [open, setOpen] = useState(false);
  const [note, setNote] = useState("");
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4 @xl:p-5">
          <p className="text-sm font-medium">Order summary</p>
          <p className="mt-1 text-sm text-muted-foreground">1 Team plan, $49.00</p>
          <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="mt-3 rounded-md border border-border px-3 py-1.5 text-xs transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none">{open ? "Remove note" : "Add a note"}</button>
          {open && (
            <div className="mt-2">
              <label htmlFor="note" className="sr-only">Note</label>
              <textarea id="note" rows={3} maxLength={120} value={note} onChange={(e) => setNote(e.target.value)} className="w-full resize-none rounded-md border border-border bg-background px-2 py-1.5 text-sm" />
              <p className="text-xs text-muted-foreground tabular-nums">{note.length} of 120</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
