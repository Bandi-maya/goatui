"use client";

import * as React from "react";

const opts = ["Product news", "Tips", "Offers"];

export default function CtaSelectAllConsents() {
  const [sel, setSel] = React.useState<string[]>(["Tips"]);
  const all = sel.length === opts.length;
  const ref = React.useRef<HTMLInputElement>(null);
  React.useEffect(() => {
    if (ref.current) ref.current.indeterminate = sel.length > 0 && !all;
  }, [sel, all]);
  const toggle = (o: string) => setSel((s) => (s.includes(o) ? s.filter((x) => x !== o) : [...s, o]));
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <label className="flex min-h-8 cursor-pointer items-center gap-2 text-xs font-medium">
            <input ref={ref} type="checkbox" checked={all} onChange={() => setSel(all ? [] : opts)} className="size-4 shrink-0 accent-primary" />
            <span>Select all</span>
          </label>
          <ul className="mt-1 space-y-1 border-t border-border pt-1">
            {opts.map((o) => (
              <li key={o}>
                <label className="flex min-h-8 cursor-pointer items-center gap-2 text-xs">
                  <input type="checkbox" checked={sel.includes(o)} onChange={() => toggle(o)} className="size-4 shrink-0 accent-primary" />
                  <span className="break-words">{o}</span>
                </label>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
