"use client";

import { useState } from "react";

export default function CtaConfirmEmail() {
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const state = !b ? "idle" : a === b ? "ok" : "bad";
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <form onSubmit={(e) => e.preventDefault()} className="rounded-md border border-border bg-card p-4 @xl:p-5">
          <input
            type="email"
            aria-label="Email"
            placeholder="Email"
            value={a}
            onChange={(e) => setA(e.target.value)}
            className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
          />
          <input
            type="email"
            aria-label="Confirm email"
            placeholder="Confirm"
            value={b}
            onChange={(e) => setB(e.target.value)}
            aria-invalid={state === "bad"}
            className={`mt-2 w-full rounded-md border bg-background px-3 py-2 text-sm ${state === "bad" ? "border-destructive" : "border-border"}`}
          />
          <p className="mt-2 min-h-5 text-xs text-muted-foreground" aria-live="polite">
            {state === "ok" ? "Emails match" : state === "bad" ? "Emails do not match" : "Type it again"}
          </p>
          <button
            type="submit"
            disabled={state !== "ok"}
            className="mt-2 rounded-md bg-primary px-3 py-1.5 text-sm text-primary-foreground transition-[transform,opacity] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] disabled:opacity-50 motion-reduce:transition-none"
          >
            Continue
          </button>
        </form>
      </div>
    </section>
  );
}
