"use client";

import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Copy01Icon, Tick02Icon } from "@hugeicons/core-free-icons";

const CMD = "npx goatui add pricing-cards";

export default function CtaCopy() {
  const [ok, setOk] = React.useState(false);
  const copy = () => {
    navigator.clipboard?.writeText(CMD).catch(() => {});
    setOk(true);
    setTimeout(() => setOk(false), 1600);
  };
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-xl px-3 py-8 text-center @xl:px-6 @xl:py-14">
        <h2 className="break-words text-balance text-xl font-semibold tracking-tight @sm:text-2xl @xl:text-3xl">Try it in one line</h2>
        <p className="mt-2 text-sm text-muted-foreground">Paste this in your terminal. That is the whole setup.</p>
        <div className="mt-4 flex items-center gap-2 rounded-md border border-border bg-card p-1.5 pl-3 text-left @xl:mt-6">
          <code className="min-w-0 flex-1 break-all font-mono text-xs @xl:text-sm">{CMD}</code>
          <button type="button" onClick={copy} aria-label={ok ? "Copied" : "Copy command"} className="grid size-11 shrink-0 place-items-center rounded-lg bg-secondary transition-[transform,background-color] duration-150 hover:bg-muted active:scale-[0.95]">
            <HugeiconsIcon icon={ok ? Tick02Icon : Copy01Icon} size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
