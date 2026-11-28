"use client";

import * as React from "react";

const groups = [
  { id: "billing", title: "Billing", items: ["How do refunds work?", "Can I change plans?"] },
  { id: "usage", title: "Usage", items: ["Is there a rate limit?", "Can I invite teammates?"] },
];

export default function FaqCategoryJump() {
  const [active, setActive] = React.useState("billing");
  const refs = React.useRef<Record<string, HTMLElement | null>>({});
  const go = (id: string) => {
    setActive(id);
    refs.current[id]?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-2xl px-3 py-6 @xl:px-6 @xl:py-10">
        <nav aria-label="FAQ categories" className="flex flex-wrap gap-1.5">
          {groups.map((g) => (
            <button key={g.id} type="button" aria-current={active === g.id} onClick={() => go(g.id)}
              className={`min-h-8 rounded-full border px-3 text-xs transition-[background-color,color,transform] duration-150 active:scale-[0.96] ${active === g.id ? "border-transparent bg-primary text-primary-foreground" : "border-border text-muted-foreground"}`}>{g.title}</button>
          ))}
        </nav>
        <div className="mt-4 space-y-4">
          {groups.map((g) => (
            <section key={g.id} ref={(el) => { refs.current[g.id] = el; }} className={`rounded-md border bg-card p-4 transition-colors duration-200 ${active === g.id ? "border-primary" : "border-border"}`}>
              <h3 className="text-sm font-semibold">{g.title}</h3>
              <ul className="mt-2 space-y-1.5 text-sm text-muted-foreground">
                {g.items.map((q) => <li key={q} className="break-words">{q}</li>)}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
