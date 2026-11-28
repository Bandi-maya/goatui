"use client";

import { useState } from "react";

const TAKEN = ["admin", "maya", "team"];

export default function CtaUsernameCheck() {
  const [u, setU] = useState("");
  const name = u.trim().toLowerCase();
  const state = !name ? "idle" : name.length < 3 ? "short" : TAKEN.includes(name) ? "taken" : "ok";
  const msg = { idle: "Pick a username", short: "At least 3 characters", taken: "Already taken", ok: "Available" }[state];
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4 @xl:p-5">
          <label htmlFor="un" className="text-sm font-medium">Username</label>
          <input
            id="un"
            value={u}
            onChange={(e) => setU(e.target.value)}
            placeholder="yourname"
            aria-invalid={state === "taken" || state === "short"}
            className={`mt-2 w-full rounded-md border bg-background px-3 py-2 text-sm ${state === "taken" ? "border-destructive" : "border-border"}`}
          />
          <p className="mt-2 min-h-5 text-xs text-muted-foreground" aria-live="polite">{msg}</p>
          <button
            type="button"
            disabled={state !== "ok"}
            className="mt-2 rounded-md bg-primary px-3 py-1.5 text-sm text-primary-foreground transition-[transform,opacity] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] disabled:opacity-50 motion-reduce:transition-none"
          >
            Claim
          </button>
        </div>
      </div>
    </section>
  );
}
