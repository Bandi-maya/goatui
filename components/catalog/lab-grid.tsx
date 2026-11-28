"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";

export type LabItem = { id: string; name: string; Component: React.ComponentType<Record<string, never>> };

const HIDE_CHROME = ".site-header,.site-footer{display:none!important}";

/** Shared lab grid for the copy-paste families: ?only=v03 isolates one variant. */
export function LabGrid({ title, note, items }: { title: string; note: string; items: LabItem[] }) {
  const params = useSearchParams();
  const only = params.get("only");
  const list = only ? items.filter((c) => c.id === only) : items;

  if (only && list.length === 1) {
    const Only = list[0].Component;
    return (
      <main className="flex min-h-[70vh] items-center justify-center p-4" data-variant={only}>
        <style>{HIDE_CHROME}</style>
        <Only />
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-6xl p-4 sm:p-6">
      <style>{HIDE_CHROME}</style>
      <header className="mb-6">
        <h1 className="text-xl font-bold text-foreground sm:text-2xl">{title}</h1>
        <p className="mt-1 text-sm text-muted-foreground">{note}</p>
      </header>
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {list.map(({ id, name, Component }) => (
          <section key={id} data-variant={id} aria-label={name} className="rounded-md border border-border bg-card p-3 shadow-sm sm:p-4">
            <span className="mb-3 block text-xs text-muted-foreground">
              <b className="mr-1.5 font-bold text-primary">{id}</b> {name}
            </span>
            <div className="flex min-h-[220px] items-center justify-center overflow-hidden rounded-md bg-background p-3 sm:p-4">
              <Component />
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
