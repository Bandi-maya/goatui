"use client";

import * as React from "react";

const qs = [
  { q: "Can I use it offline?", a: "Yes. Components are plain files in your repo." },
  { q: "How do I theme it?", a: "Change the theme variables in your global stylesheet." },
  { q: "Is it accessible?", a: "Controls are real buttons with visible focus and labels." },
];

export default function FaqKeyboardHints() {
  const [open, setOpen] = React.useState(0);
  const btns = React.useRef<(HTMLButtonElement | null)[]>([]);
  const onKey = (e: React.KeyboardEvent, i: number) => {
    const n = e.key === "ArrowDown" ? (i + 1) % qs.length : e.key === "ArrowUp" ? (i + qs.length - 1) % qs.length : -1;
    if (n < 0) return;
    e.preventDefault();
    btns.current[n]?.focus();
  };
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-xl px-3 py-6 @xl:px-6 @xl:py-10">
        <p className="mb-2 text-xs text-muted-foreground">Use the up and down arrow keys to move between questions.</p>
        <div className="divide-y divide-border rounded-md border border-border bg-card">
          {qs.map((x, i) => (
            <div key={x.q} className="p-1">
              <button ref={(el) => { btns.current[i] = el; }} type="button" aria-expanded={open === i} onKeyDown={(e) => onKey(e, i)} onClick={() => setOpen(open === i ? -1 : i)}
                className="min-h-10 w-full rounded-lg px-2 text-left text-sm font-medium break-words transition-colors duration-150 hover:bg-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring active:scale-[0.99]">{x.q}</button>
              <div className={`grid transition-[grid-template-rows] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none ${open === i ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                <p className="overflow-hidden px-2 text-sm text-muted-foreground break-words">{x.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
