"use client";

import { useState } from "react";

export default function CtaAcceptDecline() {
  const [r, setR] = useState<"accepted" | "declined" | null>(null);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4 @xl:p-5">
          <p className="text-sm font-medium">Lena invited you to Acme</p>
          <p className="mt-0.5 text-xs text-muted-foreground">Role: editor</p>
          <div className="mt-3" aria-live="polite">
            {r ? (
              <div>
                <p className="text-sm">{r === "accepted" ? "You joined Acme." : "Invite declined."}</p>
                <button type="button" onClick={() => setR(null)} className="mt-2 rounded-md border border-border px-3 py-1.5 text-xs transition-transform duration-200 active:scale-[0.97] motion-reduce:transition-none">Undo</button>
              </div>
            ) : (
              <div className="flex flex-wrap gap-2">
                <button type="button" onClick={() => setR("accepted")} className="rounded-md bg-primary px-3 py-1.5 text-sm text-primary-foreground transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none">Accept</button>
                <button type="button" onClick={() => setR("declined")} className="rounded-md border border-border px-3 py-1.5 text-sm transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none">Decline</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
