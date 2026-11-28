"use client";

import { useState } from "react";

const T: Record<string, string> = {
  "TK-102": "In review",
  "TK-205": "Resolved",
};

export default function FaqTicketStatus() {
  const [id, setId] = useState("");
  const [res, setRes] = useState<string | null>(null);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setRes(T[id.trim().toUpperCase()] ?? "Not found");
          }}
          className="rounded-md border border-border bg-card p-4 @xl:p-5"
        >
          <label htmlFor="tk" className="text-sm font-medium">Ticket status</label>
          <input
            id="tk"
            value={id}
            onChange={(e) => setId(e.target.value)}
            placeholder="TK-102"
            className="mt-2 w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
          />
          <button
            type="submit"
            className="mt-2 rounded-md bg-primary px-3 py-1.5 text-sm text-primary-foreground transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none"
          >
            Check
          </button>
          <p className="mt-2 min-h-5 text-sm text-muted-foreground" aria-live="polite">{res}</p>
        </form>
      </div>
    </section>
  );
}
