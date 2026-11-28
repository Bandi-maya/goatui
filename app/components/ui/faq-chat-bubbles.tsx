"use client";

import * as React from "react";

const qa = [
  { q: "Is it free?", a: "Yes, every component is free." },
  { q: "Can I edit it?", a: "Yes. It is plain TSX." },
];

export default function FaqChatBubbles() {
  const [asked, setAsked] = React.useState<number[]>([]);
  const left = qa.map((x, i) => i).filter((i) => !asked.includes(i));
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <ul className={asked.length ? "mb-2 space-y-2" : "hidden"} aria-live="polite">
            {asked.map((i) => (
              <li key={i} className="space-y-1 animate-in fade-in duration-200 motion-reduce:animate-none">
                <p className="ml-auto w-fit max-w-[85%] rounded-md bg-primary px-2 py-1 text-xs break-words text-primary-foreground">{qa[i].q}</p>
                <p className="w-fit max-w-[85%] rounded-md bg-muted px-2 py-1 text-xs break-words">{qa[i].a}</p>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-2">
            {left.map((i) => (
              <button key={i} type="button" onClick={() => setAsked([...asked, i])} className="min-h-8 whitespace-nowrap rounded-lg border border-border px-3 text-xs transition-transform duration-150 active:scale-[0.97] motion-reduce:transition-none">{qa[i].q}</button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
