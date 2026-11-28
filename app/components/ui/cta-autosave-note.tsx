"use client";

import * as React from "react";

export default function CtaAutosaveNote() {
  const [v, setV] = React.useState("");
  const [state, setState] = React.useState<"idle" | "saving" | "saved">("idle");
  const timers = React.useRef<number[]>([]);
  const change = (val: string) => {
    setV(val);
    setState("saving");
    timers.current.forEach(window.clearTimeout);
    timers.current = [window.setTimeout(() => setState("saved"), 800)];
  };
  React.useEffect(() => () => timers.current.forEach(window.clearTimeout), []);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <label htmlFor="auto-note" className="block text-xs text-muted-foreground">Note</label>
          <textarea id="auto-note" rows={2} value={v} onChange={(e) => change(e.target.value)} className="mt-1 w-full min-w-0 resize-none rounded-lg border border-border bg-background px-2 py-1.5 text-xs" />
          <p role="status" className="mt-1 min-h-4 text-xs text-muted-foreground">{state === "saving" ? "Saving" : state === "saved" ? "Saved" : "Changes save on their own"}</p>
        </div>
      </div>
    </section>
  );
}
