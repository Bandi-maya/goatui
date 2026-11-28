"use client";

import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Tick02Icon } from "@hugeicons/core-free-icons";

export default function CtaCopyCode() {
  const [done, setDone] = React.useState(false);
  const copy = () => {
    void navigator.clipboard?.writeText("GOAT10").catch(() => {});
    setDone(true);
    window.setTimeout(() => setDone(false), 1800);
  };
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <p className="text-sm font-medium break-words">Take 10% off</p>
          <p className="mt-1 text-xs text-muted-foreground break-words">Use this code at checkout.</p>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <code className="rounded-lg border border-dashed border-border px-2 py-1 text-sm whitespace-nowrap">GOAT10</code>
            <button type="button" onClick={copy} className="inline-flex min-h-8 items-center gap-1 whitespace-nowrap rounded-lg bg-primary px-3 text-sm text-primary-foreground transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none">
              {done && <HugeiconsIcon icon={Tick02Icon} size={14} />}{done ? "Copied" : "Copy"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
