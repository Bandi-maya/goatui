"use client";

import * as React from "react";

const items = [
  { role: "Designer", who: "Ira", text: "Dropped into my project in minutes." },
  { role: "Developer", who: "Kabir", text: "Tokens made theming trivial." },
  { role: "Designer", who: "Mei", text: "Spacing feels considered everywhere." },
  { role: "Developer", who: "Noah", text: "No dependencies to untangle." },
];
const roles = ["All", "Designer", "Developer"];

export default function TestimonialsFilter() {
  const [role, setRole] = React.useState("All");
  const shown = items.filter((i) => role === "All" || i.role === role);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-3xl px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="flex flex-wrap gap-1.5">
          {roles.map((r) => (
            <button key={r} type="button" aria-pressed={role === r} onClick={() => setRole(r)}
              className={`min-h-8 rounded-full border px-3 text-xs transition-[background-color,color,transform] duration-150 active:scale-[0.96] ${role === r ? "border-transparent bg-primary text-primary-foreground" : "border-border text-muted-foreground"}`}>{r}</button>
          ))}
        </div>
        <ul className="mt-4 grid grid-cols-1 gap-3 @xl:grid-cols-2">
          {shown.map((i) => (
            <li key={i.who} className="rounded-md border border-border bg-card p-4 animate-in fade-in motion-reduce:animate-none">
              <p className="text-sm break-words">&ldquo;{i.text}&rdquo;</p>
              <p className="mt-2 text-xs text-muted-foreground">{i.who}, {i.role}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
