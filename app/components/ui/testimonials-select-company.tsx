"use client";

import * as React from "react";

const items = [["Asha", "Northwind", "Saved us a week."], ["Ben", "Globex", "Clean and simple."], ["Cara", "Northwind", "Works as promised."], ["Dev", "Initech", "Good docs."]];
const cos = ["All", "Northwind", "Globex", "Initech"];

export default function TestimonialsSelectCompany() {
  const [c, setC] = React.useState("All");
  const list = c === "All" ? items : items.filter((i) => i[1] === c);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <label htmlFor="tsc" className="block text-sm font-medium break-words">Company</label>
        <select id="tsc" value={c} onChange={(e) => setC(e.target.value)} className="mt-2 block w-full rounded-md border border-border bg-background px-2 py-1.5 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring">
          {cos.map((x) => (<option key={x}>{x}</option>))}
        </select>
        <ul className="mt-3 space-y-2">
          {list.map(([n, co, q]) => (
            <li key={n} className="rounded-md border border-border bg-card p-3 animate-in fade-in duration-200 motion-reduce:animate-none">
              <p className="text-sm break-words">{q}</p>
              <p className="mt-1 text-xs text-muted-foreground break-words">{n}, {co}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
