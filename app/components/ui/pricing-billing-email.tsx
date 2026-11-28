"use client";

import { useState } from "react";

export default function PricingBillingEmail() {
  const [email, setEmail] = useState("ana@acme.co");
  const [draft, setDraft] = useState(email);
  const [editing, setEditing] = useState(false);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4 @xl:p-5">
          <p className="text-sm font-medium">Send invoices to</p>
          {editing ? (
            <form
              className="mt-2"
              onSubmit={(e) => {
                e.preventDefault();
                if (draft.includes("@")) {
                  setEmail(draft);
                  setEditing(false);
                }
              }}
            >
              <input aria-label="Billing email" type="email" value={draft} onChange={(e) => setDraft(e.target.value)} className="w-full rounded-md border border-border bg-background px-2 py-1.5 text-sm" />
              <div className="mt-2 flex flex-wrap gap-2">
                <button type="submit" className="rounded-md bg-primary px-3 py-1.5 text-sm text-primary-foreground transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none">Save</button>
                <button type="button" onClick={() => { setDraft(email); setEditing(false); }} className="rounded-md border border-border px-3 py-1.5 text-sm transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none">Cancel</button>
              </div>
            </form>
          ) : (
            <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-2">
              <p className="break-all text-sm text-muted-foreground" aria-live="polite">{email}</p>
              <button type="button" onClick={() => setEditing(true)} className="rounded-md border border-border px-3 py-1.5 text-sm transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none">Edit</button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
