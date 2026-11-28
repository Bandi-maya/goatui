"use client";

import * as React from "react";

const FAQS = [
  ["Can I cancel any time?", "Yes. Cancel from settings and you keep access until the period ends."],
  ["Do you offer discounts for students?", "Yes, 50% off with a school email."],
  ["Where is my data stored?", "In the region you pick when you create the workspace."],
];

export default function FaqContact() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-2xl px-3 py-6 @xl:px-6 @xl:py-10">
        <h2 className="text-balance break-words text-xl @sm:text-2xl font-semibold tracking-tight @xl:text-3xl">Common questions</h2>
        <dl className="mt-4 space-y-4 @xl:mt-6 @xl:space-y-6">
          {FAQS.map(([q, a]) => (
            <div key={q}>
              <dt className="text-sm font-medium @xl:text-base">{q}</dt>
              <dd className="mt-1 text-sm leading-relaxed text-muted-foreground @xl:text-base">{a}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-6 flex flex-col gap-3 rounded-md bg-secondary p-4 @xl:mt-8 @xl:flex-row @xl:items-center @xl:justify-between @xl:p-5">
          <div>
            <p className="text-sm font-medium">Still stuck?</p>
            <p className="text-sm text-muted-foreground">A person replies within one working day.</p>
          </div>
          <a href="mailto:hello@example.com" className="inline-flex min-h-11 items-center justify-center rounded-xl bg-foreground px-5 text-sm font-medium text-background transition-[transform,opacity] duration-150 hover:opacity-90 active:scale-[0.97]">
            Email support
          </a>
        </div>
      </div>
    </section>
  );
}
