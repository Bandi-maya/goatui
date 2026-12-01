"use client";

import * as React from "react";
import Link from "next/link";
import { COMPONENT_DOCS } from "./components-data";
import { groupDocs } from "./component-families";

function SearchBox({ value, onChange, count }: { value: string; onChange: (v: string) => void; count: number }) {
  return (
    <div>
      <input
        type="search"
        aria-label="Search components"
        placeholder="Search components"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-10 w-full rounded-lg border border-input bg-transparent px-3 text-sm outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
      />
      <p role="status" className="mt-1.5 text-xs text-muted-foreground">
        {value ? `${count} match${count === 1 ? "" : "es"}` : `${COMPONENT_DOCS.length} components`}
      </p>
    </div>
  );
}

/** Grouped card grid with live search, for the components index page. */
export function ComponentsIndex() {
  const [q, setQ] = React.useState("");
  const groups = React.useMemo(() => groupDocs(COMPONENT_DOCS, q), [q]);
  const count = groups.reduce((n, g) => n + g.docs.length, 0);
  return (
    <div className="mt-8">
      <SearchBox value={q} onChange={setQ} count={count} />
      {groups.length === 0 && <p className="mt-8 text-sm text-muted-foreground">No components match "{q}".</p>}
      {groups.map((g) => (
        <section key={g.family} className="mt-8" aria-labelledby={`fam-${g.family}`}>
          <h2 id={`fam-${g.family}`} className="text-sm font-semibold text-foreground">
            {g.family} <span className="font-normal text-muted-foreground">({g.docs.length})</span>
          </h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {g.docs.map((c) => (
              <Link
                key={c.slug}
                href={`/docs/package/components/${c.slug}`}
                className="rounded-xl border border-border bg-card p-4 text-left transition-colors hover:border-primary/50 hover:bg-secondary/50"
              >
                <div className="text-sm font-semibold text-foreground">{c.name}</div>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-foreground">{c.description}</p>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

/** Most links one sidebar shows. The full list is thousands of links, so a page lists a window around the current component and search covers the rest. */
const SIDEBAR_LIMIT = 40;

/** Links near the current component, or the first matches of a search, for the component page sidebar. */
export function ComponentsSidebar({ current }: { current?: string }) {
  const [q, setQ] = React.useState("");
  const searching = q.trim().length > 0;
  const groups = React.useMemo(() => {
    const all = groupDocs(COMPONENT_DOCS, q);
    if (searching) {
      let left = SIDEBAR_LIMIT * 2;
      return all
        .map((g) => {
          const docs = g.docs.slice(0, Math.max(left, 0));
          left -= docs.length;
          return { ...g, docs };
        })
        .filter((g) => g.docs.length > 0);
    }
    const own = all.find((g) => g.docs.some((c) => c.slug === current)) ?? all[0];
    if (!own) return [];
    const at = Math.max(own.docs.findIndex((c) => c.slug === current), 0);
    const start = Math.max(0, Math.min(at - SIDEBAR_LIMIT / 2, own.docs.length - SIDEBAR_LIMIT));
    return [{ ...own, docs: own.docs.slice(start, start + SIDEBAR_LIMIT) }];
  }, [q, current, searching]);
  const total = React.useMemo(() => (searching ? groupDocs(COMPONENT_DOCS, q).reduce((n, g) => n + g.docs.length, 0) : COMPONENT_DOCS.length), [q, searching]);
  return (
    <nav aria-label="Components" className="space-y-5 text-sm">
      <SearchBox value={q} onChange={setQ} count={total} />
      {groups.map((g) => (
        <div key={g.family}>
          <p className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">{g.family}</p>
          <ul>
            {g.docs.map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/docs/package/components/${c.slug}`}
                  aria-current={c.slug === current ? "page" : undefined}
                  className={
                    c.slug === current
                      ? "flex min-h-8 items-center rounded-md bg-accent px-2 font-medium text-accent-foreground"
                      : "flex min-h-8 items-center rounded-md px-2 text-muted-foreground transition-colors hover:text-foreground"
                  }
                >
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
      <Link href="/docs/package/components" className="flex min-h-8 items-center rounded-md px-2 text-xs font-medium text-primary hover:underline">
        All components
      </Link>
    </nav>
  );
}
