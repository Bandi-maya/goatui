"use client";

import { useState } from "react";

export default function CtaCodeMask() {
  const [v, setV] = useState("");
  const raw = v.replace(/[^a-z0-9]/gi, "").toUpperCase().slice(0, 8);
  const shown = raw.length > 4 ? `${raw.slice(0, 4)}-${raw.slice(4)}` : raw;
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4 @xl:p-5">
          <label htmlFor="cm" className="text-sm font-medium">Invite code</label>
          <input
            id="cm"
            value={shown}
            onChange={(e) => setV(e.target.value)}
            placeholder="ABCD-1234"
            autoComplete="off"
            className="mt-2 w-full rounded-md border border-border bg-background px-3 py-2 font-mono text-sm tracking-wider"
          />
          <p className="mt-2 min-h-5 text-xs text-muted-foreground">{raw.length}/8 characters</p>
          <button
            type="button"
            disabled={raw.length < 8}
            className="mt-2 rounded-md bg-primary px-3 py-1.5 text-sm text-primary-foreground transition-[transform,opacity] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] disabled:opacity-50 motion-reduce:transition-none"
          >
            Redeem
          </button>
        </div>
      </div>
    </section>
  );
}
