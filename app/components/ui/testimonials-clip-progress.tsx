"use client";

import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { PauseIcon, PlayIcon } from "@hugeicons/core-free-icons";

export default function TestimonialsClipProgress() {
  const [on, setOn] = React.useState(false);
  const [t, setT] = React.useState(0);
  React.useEffect(() => {
    if (!on) return;
    const id = window.setInterval(() => {
      setT((x) => {
        if (x >= 100) { setOn(false); return 0; }
        return x + 5;
      });
    }, 150);
    return () => window.clearInterval(id);
  }, [on]);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <p className="text-sm break-words">Hear how Asha uses it.</p>
          <div className="mt-2 flex items-center gap-2">
            <button type="button" aria-label={on ? "Pause clip" : "Play clip"} onClick={() => setOn((v) => !v)} className="grid size-8 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.95] motion-reduce:transition-none"><HugeiconsIcon icon={on ? PauseIcon : PlayIcon} size={14} /></button>
            <div role="progressbar" aria-valuenow={t} aria-valuemin={0} aria-valuemax={100} className="h-1.5 min-w-0 flex-1 rounded-sm bg-muted"><div className="h-full rounded-sm bg-primary transition-[width] duration-150 ease-linear motion-reduce:transition-none" style={{ width: `${t}%` }} /></div>
          </div>
        </div>
      </div>
    </section>
  );
}
