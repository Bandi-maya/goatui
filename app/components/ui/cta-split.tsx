"use client";

import * as React from "react";

export default function CtaSplit() {
  const [email, setEmail] = React.useState("");
  const [done, setDone] = React.useState(false);

  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto grid max-w-4xl gap-5 px-3 py-8 @xl:px-6 @xl:py-14 @3xl:grid-cols-2 @3xl:items-center @3xl:gap-12">
        <div>
          <h2 className="text-balance break-words text-xl @sm:text-2xl font-semibold tracking-tight @xl:text-4xl">New components, once a week</h2>
          <p className="mt-2 text-sm text-muted-foreground @xl:text-base">One short email. Unsubscribe whenever.</p>
        </div>
        {done ? (
          <p role="status" className="rounded-md border border-border bg-card p-4 text-sm [animation:gu-pop_200ms_cubic-bezier(0.23,1,0.32,1)] motion-reduce:animate-none">
            Thanks. Check <span className="font-medium">{email}</span> to confirm.
          </p>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (email.includes("@")) setDone(true);
            }}
            className="flex flex-col items-start gap-2 @xl:flex-row @xl:items-stretch"
          >
            <label htmlFor="cta-email" className="sr-only">Email address</label>
            <input
              id="cta-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              className="min-h-11 w-full min-w-0 flex-1 rounded-md border border-input bg-card px-4 text-base outline-none transition-shadow duration-150 placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring @xl:text-sm"
            />
            <button type="submit" className="min-h-11 rounded-xl bg-primary px-5 text-sm font-medium text-primary-foreground transition-[transform,opacity] duration-150 hover:opacity-90 active:scale-[0.97]">
              Subscribe
            </button>
          </form>
        )}
      </div>
      <style>{`@keyframes gu-pop{from{opacity:0;transform:scale(0.96)}to{opacity:1;transform:none}}`}</style>
    </section>
  );
}
