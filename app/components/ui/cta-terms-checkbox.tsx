"use client";

import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Tick02Icon } from "@hugeicons/core-free-icons";

export default function CtaTermsCheckbox() {
  const [ok, setOk] = React.useState(false);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <label className="flex cursor-pointer items-start gap-2 text-xs break-words">
            <input type="checkbox" checked={ok} onChange={(e) => setOk(e.target.checked)} className="peer sr-only" />
            <span aria-hidden className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-md border transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] peer-focus-visible:ring-2 peer-focus-visible:ring-ring motion-reduce:transition-none ${ok ? "border-transparent bg-primary text-primary-foreground" : "border-border"}`}>{ok && <HugeiconsIcon icon={Tick02Icon} size={14} />}</span>
            <span>I agree to the terms.</span>
          </label>
          <button type="button" disabled={!ok} className="mt-2 min-h-8 whitespace-nowrap rounded-lg bg-primary px-3 text-sm text-primary-foreground transition-[opacity,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] disabled:opacity-40 disabled:active:scale-100 motion-reduce:transition-none">Create account</button>
        </div>
      </div>
    </section>
  );
}
