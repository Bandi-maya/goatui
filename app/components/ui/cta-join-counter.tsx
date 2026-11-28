"use client";

import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Tick02Icon } from "@hugeicons/core-free-icons";

export default function CtaJoinCounter() {
  const [joined, setJoined] = React.useState(false);
  const n = 12400 + (joined ? 1 : 0);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <p className="text-2xl font-semibold whitespace-nowrap tabular-nums">{n.toLocaleString("en-US")}</p>
          <p className="text-xs text-muted-foreground break-words">teams have joined.</p>
          <button type="button" aria-pressed={joined} onClick={() => setJoined((v) => !v)} className={`mt-2 inline-flex min-h-8 items-center gap-1 whitespace-nowrap rounded-lg px-3 text-sm transition-[background-color,color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none ${joined ? "border border-border" : "bg-primary text-primary-foreground"}`}>
            {joined && <HugeiconsIcon icon={Tick02Icon} size={14} />}{joined ? "Joined" : "Join"}
          </button>
        </div>
      </div>
    </section>
  );
}
