"use client";

import * as React from "react";

export default function CtaSubmitErrorRetry() {
  const [s, setS] = React.useState<"idle" | "loading" | "error" | "ok">("idle");
  const tries = React.useRef(0);
  const timer = React.useRef<number | null>(null);
  const send = () => {
    setS("loading");
    tries.current += 1;
    timer.current = window.setTimeout(() => setS(tries.current < 2 ? "error" : "ok"), 900);
  };
  React.useEffect(() => () => { if (timer.current) window.clearTimeout(timer.current); }, []);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <p className="text-sm break-words">Send your request to our team.</p>
          <button type="button" disabled={s === "loading" || s === "ok"} onClick={send} className="mt-2 min-h-8 whitespace-nowrap rounded-lg bg-primary px-3 text-sm text-primary-foreground transition-[opacity,transform] duration-150 active:scale-[0.97] disabled:opacity-60 disabled:active:scale-100 motion-reduce:transition-none">{s === "loading" ? "Sending" : s === "error" ? "Try again" : s === "ok" ? "Sent" : "Send"}</button>
          <p role="status" className={`mt-1 text-xs break-words ${s === "error" ? "text-destructive" : "text-muted-foreground"}`}>{s === "error" ? "Could not send. Check your connection." : s === "ok" ? "Request sent." : s === "loading" ? "One moment." : "We reply within a day."}</p>
        </div>
      </div>
    </section>
  );
}
