"use client";

import { useState } from "react";

const CO = ["Acme", "Acorn Labs", "Globex", "Initech", "Umbrella"];

export default function CtaCompanyAutocomplete() {
  const [q, setQ] = useState("");
  const [picked, setPicked] = useState(false);
  const list = q && !picked ? CO.filter((c) => c.toLowerCase().includes(q.toLowerCase())) : [];
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4 @xl:p-5">
          <label htmlFor="co" className="text-sm font-medium">Company</label>
          <input
            id="co"
            value={q}
            autoComplete="off"
            onChange={(e) => { setQ(e.target.value); setPicked(false); }}
            placeholder="Search"
            className="mt-2 w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
          />
          {list.length > 0 && (
            <ul role="listbox" aria-label="Companies" className="mt-1 divide-y divide-border rounded-md border border-border">
              {list.map((c) => (
                <li key={c} role="option" aria-selected={false}>
                  <button
                    type="button"
                    onClick={() => { setQ(c); setPicked(true); }}
                    className="w-full px-3 py-2 text-left text-sm break-words transition-colors duration-150 hover:bg-muted motion-reduce:transition-none"
                  >
                    {c}
                  </button>
                </li>
              ))}
            </ul>
          )}
          <p className="mt-2 min-h-5 text-xs text-muted-foreground" aria-live="polite">{picked ? `Selected ${q}` : ""}</p>
        </div>
      </div>
    </section>
  );
}
