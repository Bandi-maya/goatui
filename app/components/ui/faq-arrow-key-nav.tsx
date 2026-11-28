"use client";

import * as React from "react";

const qa = [["Is it free?", "Yes, free to copy."], ["Can I edit it?", "Yes, it is plain code."], ["Is it responsive?", "Yes, down to 360 pixels."]];

export default function FaqArrowKeyNav() {
  const refs = React.useRef<(HTMLButtonElement | null)[]>([]);
  const [open, setOpen] = React.useState<number | null>(null);
  const move = (e: React.KeyboardEvent, i: number) => {
    const d = e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    refs.current[(i + d + qa.length) % qa.length]?.focus();
  };
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <p className="mb-2 text-xs text-muted-foreground break-words">Use the up and down arrow keys.</p>
        <div className="space-y-2">
          {qa.map(([q, a], i) => (
            <div key={q} className="rounded-md border border-border bg-card p-3">
              <button ref={(el) => { refs.current[i] = el; }} type="button" aria-expanded={open === i} onKeyDown={(e) => move(e, i)} onClick={() => setOpen(open === i ? null : i)} className="text-left text-sm font-medium break-words outline-none focus-visible:underline">{q}</button>
              {open === i && <p className="mt-1 text-xs text-muted-foreground break-words animate-in fade-in duration-200 motion-reduce:animate-none">{a}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
