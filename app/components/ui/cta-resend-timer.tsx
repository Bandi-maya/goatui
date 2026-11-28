"use client";

import * as React from "react";

export default function CtaResendTimer() {
  const [left, setLeft] = React.useState(0);
  React.useEffect(() => {
    if (left <= 0) return;
    const t = window.setTimeout(() => setLeft((l) => l - 1), 1000);
    return () => window.clearTimeout(t);
  }, [left]);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <p className="text-sm break-words">We sent a link to your email.</p>
          <button type="button" disabled={left > 0} onClick={() => setLeft(5)} className="mt-2 min-h-8 whitespace-nowrap rounded-lg border border-border px-3 text-xs transition-[opacity,transform] duration-150 active:scale-[0.97] disabled:opacity-50 disabled:active:scale-100 motion-reduce:transition-none">Resend email</button>
          <p role="status" className="mt-1 text-xs text-muted-foreground break-words">{left > 0 ? `Resent. Try again in ${left}s.` : "Did not arrive? Resend it."}</p>
        </div>
      </div>
    </section>
  );
}
