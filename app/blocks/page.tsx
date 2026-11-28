"use client";

import { useState } from "react";
import Link from "next/link";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import { ScaledFrame, WhenVisible } from "@/components/catalog/scaled-frame";
import { BLOCKS } from "@/lib/site-blocks";

const groups = ["All", "Marketing", "Account", "Commerce", "Data"] as const;

export default function BlocksPage() {
  const [g, setG] = useState<(typeof groups)[number]>("All");
  const shown = BLOCKS.filter((b) => g === "All" || b.group === g);
  return (
    <Layout>
      <div className="mx-auto max-w-7xl px-6 py-12 sm:px-8 sm:py-16">
        <PageHero eyebrow="Blocks" title="Page sections you can drop in" lead={`${BLOCKS.length} ready sections. Open one to see it full size, then copy the code from the component page.`} />
        <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Filter blocks">
          {groups.map((x) => (
            <button key={x} type="button" aria-pressed={g === x} onClick={() => setG(x)} className={`rounded-md border px-3 py-1.5 text-left text-xs font-medium transition-[transform,background-color,color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none ${g === x ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-muted-foreground hover:text-foreground"}`}>
              {x} <span className="tabular-nums opacity-70">{x === "All" ? BLOCKS.length : BLOCKS.filter((b) => b.group === x).length}</span>
            </button>
          ))}
        </div>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((b) => (
            <li key={b.file} className="flex flex-col overflow-hidden rounded-md border border-border bg-card">
              <WhenVisible className="min-h-40 border-b border-border bg-secondary">
                <ScaledFrame src={`/goat-blocks/${b.file}.html`} title={b.name} w={1280} h={720} interactive={false} lazy />
              </WhenVisible>
              <div className="flex flex-1 flex-col gap-1 p-4 text-left">
                <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                  <h2 className="text-sm font-semibold text-foreground">{b.name}</h2>
                  <span className="text-xs text-muted-foreground">{b.group}</span>
                </div>
                <p className="text-xs leading-relaxed text-muted-foreground break-words">{b.note}</p>
                <Link href={`/goat-blocks/${b.file}.html`} className="mt-2 inline-flex w-fit min-h-8 items-center whitespace-nowrap rounded-md border border-border px-3 text-xs font-medium text-foreground transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-secondary active:scale-[0.97] motion-reduce:transition-none">Open full size</Link>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-sm text-muted-foreground">Looking for smaller pieces? Browse the <Link href="/components" className="font-medium text-primary underline-offset-4 hover:underline">component gallery</Link>.</p>
      </div>
    </Layout>
  );
}
