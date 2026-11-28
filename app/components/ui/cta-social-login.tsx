"use client";

import { useState } from "react";
import { GithubIcon, GoogleIcon, Mail01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

const OPTS = [
  ["Google", GoogleIcon],
  ["GitHub", GithubIcon],
  ["Email", Mail01Icon],
] as const;

export default function CtaSocialLogin() {
  const [p, setP] = useState<string | null>(null);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4 @xl:p-5">
          <p className="text-sm font-medium">Continue with</p>
          <div className="mt-2 flex flex-col items-start gap-2">
            {OPTS.map(([n, icon]) => (
              <button
                key={n}
                type="button"
                disabled={p !== null}
                onClick={() => setP(n)}
                className="inline-flex items-center gap-2 rounded-md border border-border px-3 py-1.5 text-sm transition-[transform,opacity] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] disabled:opacity-50 motion-reduce:transition-none"
              >
                <HugeiconsIcon icon={icon} size={16} />
                {n}
              </button>
            ))}
          </div>
          <p className="mt-2 min-h-5 text-xs text-muted-foreground" aria-live="polite">{p ? `Opening ${p}` : ""}</p>
        </div>
      </div>
    </section>
  );
}
