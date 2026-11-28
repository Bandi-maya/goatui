"use client";

import * as React from "react";

const qa = [["Is it free?", "Yes, free to copy."], ["Can I edit it?", "Yes, it is plain code."], ["Is it responsive?", "Yes, down to 360 pixels."], ["Does it need a library?", "No, only React."]];

export default function FaqRandomQuestion() {
  const [i, setI] = React.useState(0);
  const pick = () => setI((cur) => {
    const n = Math.floor(Math.random() * (qa.length - 1));
    return n >= cur ? n + 1 : n;
  });
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3">
          <p key={i} className="text-sm font-medium break-words animate-in fade-in duration-200 motion-reduce:animate-none">{qa[i][0]}</p>
          <p key={"a" + i} className="mt-1 text-xs text-muted-foreground break-words animate-in fade-in duration-200 motion-reduce:animate-none">{qa[i][1]}</p>
        </div>
        <button type="button" onClick={pick} className="mt-2 min-h-8 whitespace-nowrap rounded-lg border border-border px-3 text-sm transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none">Surprise me</button>
      </div>
    </section>
  );
}
