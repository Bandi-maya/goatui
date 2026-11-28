"use client";

import * as React from "react";

export default function FaqFeedbackToast() {
  const [toast, setToast] = React.useState<string | null>(null);
  const timer = React.useRef<number | null>(null);
  const show = (m: string) => {
    setToast(m);
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setToast(null), 2500);
  };
  React.useEffect(() => () => { if (timer.current) window.clearTimeout(timer.current); }, []);
  const b = "min-h-8 whitespace-nowrap rounded-lg border border-border px-3 text-xs transition-transform duration-150 active:scale-[0.97] motion-reduce:transition-none";
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <p className="text-sm font-medium break-words">Did this answer help?</p>
          <div className="mt-2 flex flex-wrap gap-2">
            <button type="button" onClick={() => show("Thanks for the feedback.")} className={b}>Yes</button>
            <button type="button" onClick={() => show("Thanks. We will improve it.")} className={b}>No</button>
          </div>
        </div>
        <div className="mt-2 min-h-12" aria-live="polite">
          {toast && <p role="status" className="rounded-md border border-border bg-foreground px-3 py-2 text-xs text-background break-words animate-in fade-in slide-in-from-bottom-2 duration-200 motion-reduce:animate-none">{toast}</p>}
        </div>
      </div>
    </section>
  );
}
