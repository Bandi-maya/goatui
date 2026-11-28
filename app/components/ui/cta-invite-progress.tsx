"use client";

import { useState } from "react";

export default function CtaInviteProgress() {
  const [n, setN] = useState(1);
  const done = n >= 3;
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4 @xl:p-5">
          <p className="text-sm font-medium">Invite 3 friends, get a free month</p>
          <div className="mt-3 h-2 rounded-sm bg-muted" role="progressbar" aria-valuemin={0} aria-valuemax={3} aria-valuenow={n}>
            <div className="h-full rounded-sm bg-primary transition-[width] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none" style={{ width: `${(n / 3) * 100}%` }} />
          </div>
          <p className="mt-2 text-xs text-muted-foreground" aria-live="polite">{done ? "Done. Your free month is on its way." : `${n} of 3 friends joined`}</p>
          <button type="button" disabled={done} onClick={() => setN(n + 1)} className="mt-3 rounded-md bg-primary px-3 py-1.5 text-sm text-primary-foreground disabled:opacity-50 transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none">Invite a friend</button>
        </div>
      </div>
    </section>
  );
}
