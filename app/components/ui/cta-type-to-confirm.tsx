"use client";

import { useState } from "react";

export default function CtaTypeToConfirm() {
  const [v, setV] = useState("");
  const [gone, setGone] = useState(false);
  const ok = v === "DELETE";
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4 @xl:p-5">
          {gone ? (
            <p className="text-sm" aria-live="polite">Workspace deleted.</p>
          ) : (
            <>
              <p className="text-sm font-medium">Delete this workspace</p>
              <label htmlFor="del" className="mt-2 block text-xs text-muted-foreground break-words">Type DELETE to confirm.</label>
              <input id="del" value={v} onChange={(e) => setV(e.target.value)} autoComplete="off" className="mt-1 w-full rounded-md border border-border bg-background px-2 py-1.5 text-sm" />
              <button type="button" disabled={!ok} onClick={() => setGone(true)} className="mt-3 rounded-md bg-destructive px-3 py-1.5 text-sm text-white disabled:opacity-50 transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none">Delete</button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
