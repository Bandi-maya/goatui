"use client";

import * as React from "react";

const rows = [
  ["Projects", "3", "50"],
  ["Seats", "1", "10"],
  ["Support", "Email", "Chat"],
];

export default function PricingCompareDrawer() {
  const ref = React.useRef<HTMLDialogElement>(null);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <p className="text-sm font-medium break-words">Not sure which plan?</p>
          <button type="button" onClick={() => ref.current?.showModal()} className="mt-2 min-h-8 whitespace-nowrap rounded-lg border border-border px-3 text-xs transition-transform duration-150 active:scale-[0.97] motion-reduce:transition-none">Compare plans</button>
          <dialog ref={ref} onClick={(e) => { if (e.target === ref.current) ref.current?.close(); }} className="m-0 mt-auto w-full max-w-none rounded-t-md border border-border bg-background p-4 text-foreground backdrop:bg-foreground/30 open:animate-in open:slide-in-from-bottom open:duration-200 motion-reduce:animate-none">
            <div className="mx-auto max-w-md">
              <p className="text-sm font-medium">Free vs Pro</p>
              <div className="mt-2 overflow-hidden rounded-md border border-border">
                <table className="w-full text-xs">
                  <thead className="bg-muted text-left"><tr><th className="p-2"><span className="sr-only">Limit</span></th><th className="p-2 font-medium">Free</th><th className="p-2 font-medium">Pro</th></tr></thead>
                  <tbody>
                    {rows.map((r) => (
                      <tr key={r[0]} className="border-t border-border"><th scope="row" className="p-2 text-left font-medium">{r[0]}</th><td className="p-2">{r[1]}</td><td className="p-2">{r[2]}</td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <button type="button" onClick={() => ref.current?.close()} className="mt-3 min-h-8 whitespace-nowrap rounded-lg border border-border px-3 text-xs transition-transform duration-150 active:scale-[0.97] motion-reduce:transition-none">Close</button>
            </div>
          </dialog>
        </div>
      </div>
    </section>
  );
}
