"use client";

import { useState } from "react";

const ROLES = ["Designer", "Developer", "Founder"];

export default function CtaRolePick() {
  const [role, setRole] = useState<string | null>(null);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4 @xl:p-5">
          <p className="text-sm font-medium">I am a</p>
          <div className="mt-2 flex flex-wrap gap-2" role="radiogroup" aria-label="Role">
            {ROLES.map((r) => (
              <button
                key={r}
                type="button"
                role="radio"
                aria-checked={role === r}
                onClick={() => setRole(r)}
                className={`rounded-md border px-3 py-1.5 text-left text-sm transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none ${role === r ? "border-primary bg-primary text-primary-foreground" : "border-border"}`}
              >
                {r}
              </button>
            ))}
          </div>
          <button
            type="button"
            disabled={!role}
            className="mt-3 rounded-md bg-primary px-3 py-1.5 text-left text-sm text-primary-foreground transition-[transform,opacity] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] disabled:opacity-50 motion-reduce:transition-none"
          >
            {role ? `Start as ${role}` : "Pick a role"}
          </button>
        </div>
      </div>
    </section>
  );
}
