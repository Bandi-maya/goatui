"use client";

import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ChevronLeftIcon, ChevronRightIcon } from "@hugeicons/core-free-icons";

const qa = [["Is it free?", "Yes, free to copy."], ["Can I edit it?", "Yes, it is plain code."], ["Is it responsive?", "Yes, down to 360 pixels."]];

export default function FaqPrevNextQuestion() {
  const [i, setI] = React.useState(0);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <p key={i} className="text-sm font-medium break-words animate-in fade-in duration-200 motion-reduce:animate-none">{qa[i][0]}</p>
          <p className="mt-1 text-xs text-muted-foreground break-words">{qa[i][1]}</p>
          <div className="mt-2 flex items-center gap-2">
            <button type="button" aria-label="Previous question" onClick={() => setI((i + qa.length - 1) % qa.length)} className="grid size-8 place-items-center rounded-lg border border-border transition-transform duration-150 active:scale-[0.95]"><HugeiconsIcon icon={ChevronLeftIcon} size={16} /></button>
            <button type="button" aria-label="Next question" onClick={() => setI((i + 1) % qa.length)} className="grid size-8 place-items-center rounded-lg border border-border transition-transform duration-150 active:scale-[0.95]"><HugeiconsIcon icon={ChevronRightIcon} size={16} /></button>
          </div>
        </div>
      </div>
    </section>
  );
}
