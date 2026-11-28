"use client";

import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Copy01Icon, Tick02Icon } from "@hugeicons/core-free-icons";

export default function CtaCodeSnippet() {
  const [ok, setOk] = React.useState(false);
  const cmd = "npx goatui add button";
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <p className="text-sm font-medium break-words">Add it to your project</p>
          <code className="mt-2 block rounded-lg bg-secondary px-2 py-1.5 font-mono text-xs break-all">{cmd}</code>
          <button type="button" onClick={() => { navigator.clipboard?.writeText(cmd).catch(() => {}); setOk(true); setTimeout(() => setOk(false), 1500); }} className="mt-2 inline-flex min-h-9 items-center gap-1.5 whitespace-nowrap rounded-lg border border-border px-3 py-1.5 text-xs transition-transform duration-150 active:scale-[0.97]">
            <HugeiconsIcon icon={ok ? Tick02Icon : Copy01Icon} size={14} />
            {ok ? "Copied" : "Copy"}
          </button>
        </div>
      </div>
    </section>
  );
}
