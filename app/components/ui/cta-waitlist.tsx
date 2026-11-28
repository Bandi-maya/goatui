"use client";

import * as React from "react";

export default function CtaWaitlist() {
  const [n, setN] = React.useState(2481);
  const [joined, setJoined] = React.useState(false);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-8 text-center @xl:px-6 @xl:py-14">
        <h2 className="break-words text-balance text-xl font-semibold tracking-tight @sm:text-2xl @xl:text-3xl">Join the waitlist</h2>
        <p className="mt-2 text-sm text-muted-foreground"><span className="font-medium tabular-nums text-foreground">{n.toLocaleString("en-US")}</span> people are ahead of you.</p>
        <button
          type="button"
          disabled={joined}
          onClick={() => { setJoined(true); setN((v) => v + 1); }}
          className="mt-5 min-h-11 rounded-xl bg-primary px-6 text-sm font-medium text-primary-foreground transition-[transform,opacity] duration-150 hover:opacity-90 active:scale-[0.97] disabled:bg-secondary disabled:text-muted-foreground"
        >
          {joined ? "You are on the list" : "Join now"}
        </button>
      </div>
    </section>
  );
}
