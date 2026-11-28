"use client";

import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { PauseIcon, PlayIcon } from "@hugeicons/core-free-icons";

const items = [["Asha", "Saved us a week."], ["Ben", "Clean and simple."], ["Cara", "Works as promised."]];

export default function TestimonialsAutoplayPause() {
  const [i, setI] = React.useState(0);
  const [on, setOn] = React.useState(true);
  React.useEffect(() => {
    if (!on) return;
    const id = window.setInterval(() => setI((x) => (x + 1) % items.length), 2500);
    return () => window.clearInterval(id);
  }, [on]);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <figure className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <blockquote key={i} className="text-sm break-words animate-in fade-in duration-300 motion-reduce:animate-none">{items[i][1]}</blockquote>
          <figcaption className="mt-1 text-xs text-muted-foreground break-words">{items[i][0]}</figcaption>
        </figure>
        <button type="button" aria-label={on ? "Pause rotation" : "Play rotation"} onClick={() => setOn((v) => !v)} className="mt-2 grid size-8 place-items-center rounded-lg border border-border transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.95] motion-reduce:transition-none"><HugeiconsIcon icon={on ? PauseIcon : PlayIcon} size={16} /></button>
      </div>
    </section>
  );
}
