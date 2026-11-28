"use client";

import { useState } from "react";

export default function PricingPoNumber() {
  const [edit, setEdit] = useState(false);
  const [po, setPo] = useState("");
  const [saved, setSaved] = useState("");
  const b = "rounded-md border border-border px-3 py-1.5 text-left text-sm transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none";
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4 @xl:p-5">
          <p className="text-sm text-muted-foreground">Invoice #1042</p>
          <p className="text-lg font-semibold tabular-nums">$49.00</p>
          {edit ? (
            <form
              onSubmit={(e) => { e.preventDefault(); setSaved(po.trim()); setEdit(false); }}
              className="mt-3"
            >
              <input
                aria-label="PO number"
                value={po}
                onChange={(e) => setPo(e.target.value)}
                placeholder="PO 4521"
                className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
              />
              <button type="submit" className="mt-2 rounded-md bg-primary px-3 py-1.5 text-sm text-primary-foreground transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none">Save</button>
            </form>
          ) : (
            <div className="mt-3" aria-live="polite">
              {saved && <p className="mb-2 text-sm">PO on invoice: {saved}</p>}
              <button type="button" onClick={() => { setPo(saved); setEdit(true); }} className={b}>{saved ? "Edit PO number" : "Add PO number"}</button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
