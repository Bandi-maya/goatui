"use client";

import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Link01Icon, Tick02Icon } from "@hugeicons/core-free-icons";

export default function CtaShareLink() {
  const [ok, setOk] = React.useState(false);
  const url = "goatui.app/invite/abc";
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <p className="text-sm font-medium break-words">Invite a friend</p>
          <p className="mt-1 rounded-lg bg-secondary px-2 py-1.5 font-mono text-xs break-all">{url}</p>
          <button type="button" onClick={() => { navigator.clipboard?.writeText(url).catch(() => {}); setOk(true); setTimeout(() => setOk(false), 1500); }} className="mt-2 inline-flex min-h-9 items-center gap-1.5 whitespace-nowrap rounded-lg border border-border px-3 py-1.5 text-xs transition-transform duration-150 active:scale-[0.97]">
            <HugeiconsIcon icon={ok ? Tick02Icon : Link01Icon} size={14} />{ok ? "Link copied" : "Copy link"}
          </button>
        </div>
      </div>
    </section>
  );
}
