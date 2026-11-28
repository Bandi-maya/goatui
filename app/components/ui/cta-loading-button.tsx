"use client";

import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Tick02Icon } from "@hugeicons/core-free-icons";

export default function CtaLoadingButton() {
  const [s, setS] = React.useState<"idle" | "loading" | "done">("idle");
  const go = () => {
    if (s !== "idle") return;
    setS("loading");
    window.setTimeout(() => setS("done"), 1400);
    window.setTimeout(() => setS("idle"), 3200);
  };
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <p className="text-sm font-medium break-words">Start your trial</p>
          <button type="button" onClick={go} aria-busy={s === "loading"} className="mt-2 inline-flex min-h-9 items-center gap-2 whitespace-nowrap rounded-lg bg-primary px-3 text-sm text-primary-foreground transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none">
            {s === "loading" && <span aria-hidden className="size-3.5 animate-spin rounded-full border-2 border-primary-foreground/40 border-t-primary-foreground motion-reduce:animate-none" />}
            {s === "done" && <HugeiconsIcon icon={Tick02Icon} size={14} />}
            {s === "idle" ? "Start" : s === "loading" ? "Working" : "Done"}
          </button>
        </div>
      </div>
    </section>
  );
}
