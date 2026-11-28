"use client";

import * as React from "react";

const steps = [["Create an account", "Sign up with your email."], ["Add a project", "Name it and choose a template."], ["Invite your team", "Share a link or send invites."]];

export default function FaqNumberedStepsOpen() {
  const [open, setOpen] = React.useState(0);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <ol className="space-y-2">
          {steps.map(([t, d], i) => (
            <li key={t} className="rounded-md border border-border bg-card">
              <button type="button" aria-expanded={open === i} onClick={() => setOpen(i)} className="flex min-h-10 w-full items-center gap-2 px-3 py-2 text-left text-sm font-medium transition-transform duration-150 active:scale-[0.99]">
                <span className="whitespace-nowrap text-xs text-muted-foreground tabular-nums">{i + 1}</span>
                <span className="break-words">{t}</span>
              </button>
              {open === i && <p className="px-3 pb-3 text-xs text-muted-foreground break-words">{d}</p>}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
