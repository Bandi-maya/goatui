"use client";

import { useEffect, useState } from "react";

const feed = ["Asha joined 2 min ago", "Ben upgraded to Pro", "Cara started a trial", "Dev joined 9 min ago"];

export default function CtaActivityTicker() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % feed.length), 2000);
    return () => clearInterval(t);
  }, []);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4 @xl:p-5">
          <p className="text-sm font-medium">Join 4,800 builders</p>
          <p key={i} role="status" className="mt-2 flex items-start gap-2 text-sm text-muted-foreground break-words animate-in fade-in slide-in-from-bottom-1 duration-300 motion-reduce:animate-none">
            <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
            {feed[i]}
          </p>
          <button type="button" className="mt-3 min-h-9 whitespace-nowrap rounded-md bg-primary px-3 text-sm text-primary-foreground transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none">Join free</button>
        </div>
      </div>
    </section>
  );
}
