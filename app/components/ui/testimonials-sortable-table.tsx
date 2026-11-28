"use client";

import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowUpDownIcon } from "@hugeicons/core-free-icons";

const rows = [
  { n: "Priya", s: 4.9 },
  { n: "Tom", s: 4.2 },
  { n: "Ana", s: 4.7 },
  { n: "Lee", s: 3.9 },
];

export default function TestimonialsSortableTable() {
  const [by, setBy] = React.useState<"n" | "s">("s");
  const sorted = [...rows].sort((a, b) => (by === "n" ? a.n.localeCompare(b.n) : b.s - a.s));
  const th = "p-1.5 text-left font-medium @xl:p-2";
  const hb = "inline-flex min-h-6 items-center gap-1 transition-transform duration-150 active:scale-[0.97] motion-reduce:transition-none";
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="overflow-hidden rounded-md border border-border">
          <table className="w-full text-xs">
            <thead className="bg-muted">
              <tr>
                <th className={th} aria-sort={by === "n" ? "ascending" : "none"}><button type="button" onClick={() => setBy("n")} className={hb}>Name<HugeiconsIcon icon={ArrowUpDownIcon} size={12} /></button></th>
                <th className={th} aria-sort={by === "s" ? "descending" : "none"}><button type="button" onClick={() => setBy("s")} className={hb}>Score<HugeiconsIcon icon={ArrowUpDownIcon} size={12} /></button></th>
              </tr>
            </thead>
            <tbody>
              {sorted.map((r) => (
                <tr key={r.n} className="border-t border-border"><td className="p-1.5 @xl:p-2">{r.n}</td><td className="p-1.5 @xl:p-2">{r.s}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
