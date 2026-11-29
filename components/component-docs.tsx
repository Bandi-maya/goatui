"use client";

import React from "react";
import { componentDocs } from "@/lib/component-docs";
import type { ApiInterface } from "@/lib/component-docs-types";

const MOTION = "transition-colors duration-150 ease-out motion-reduce:transition-none";

function SectionTitle({ id, children }: { id: string; children: string }) {
  return (
    <h3 id={id} className="group scroll-mt-24 text-base font-bold tracking-tight text-foreground">
      <a href={`#${id}`} className={`inline-flex items-baseline gap-2 rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring ${MOTION}`}>
        <span>{children}</span>
        <span aria-hidden="true" className={`text-sm text-muted-foreground opacity-0 group-hover:opacity-100 focus-visible:opacity-100 ${MOTION}`}>#</span>
      </a>
    </h3>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5 text-sm leading-6 text-muted-foreground">
      {items.map((w) => (
        <li key={w} className="flex items-start gap-2.5">
          <span className="mt-[10px] size-1 shrink-0 rounded-full bg-primary" aria-hidden="true" />
          <span className="break-words">{w}</span>
        </li>
      ))}
    </ul>
  );
}

function ApiTable({ iface }: { iface: ApiInterface }) {
  return (
    <div className="space-y-2.5">
      <h4 className="text-sm font-semibold text-foreground">
        <code className="rounded-md bg-secondary px-2 py-0.5 font-mono text-[13px] text-foreground">{iface.name}</code>
      </h4>
      <div className="overflow-x-auto rounded-md border border-border bg-card">
        <table className="w-full min-w-[560px] border-collapse text-left text-[13px]">
          <thead>
            <tr className="border-b border-border bg-secondary/50 text-xs text-muted-foreground">
              <th className="px-4 py-2.5 font-semibold">Property</th>
              <th className="px-4 py-2.5 font-semibold">Description</th>
              <th className="px-4 py-2.5 font-semibold">Type</th>
              <th className="px-4 py-2.5 font-semibold">Default</th>
            </tr>
          </thead>
          <tbody>
            {iface.props.map((p) => (
              <tr key={p.name} className={`border-b border-border/60 last:border-0 hover:bg-secondary/40 ${MOTION}`}>
                <td className="px-4 py-2.5 align-top">
                  <code className="font-mono text-xs font-semibold text-foreground">{p.name}</code>
                  {p.required && <span className="ml-1 text-destructive" title="required">*</span>}
                </td>
                <td className="px-4 py-2.5 align-top leading-6 text-muted-foreground break-words">{p.description}</td>
                <td className="px-4 py-2.5 align-top"><code className="font-mono text-xs text-primary break-words">{p.type}</code></td>
                <td className="px-4 py-2.5 align-top"><code className="font-mono text-xs text-muted-foreground break-words">{p.default ?? "None"}</code></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function ComponentDocs({ name, usage }: { name: string; usage?: string }) {
  const doc = componentDocs[name];
  if (!doc) return null;
  return (
    <div className="mt-12 space-y-12">
      {/* Usage */}
      <section aria-labelledby="docs-usage" className="space-y-4">
        <SectionTitle id="docs-usage">Usage</SectionTitle>
        <p className="text-sm leading-6 text-muted-foreground break-words">{doc.intro} Copy the code above, paste it into your project, and adapt it:</p>
        <div className="space-y-3">
          {usage && (
            <div className={`overflow-hidden rounded-md border border-border bg-card hover:border-primary/40 ${MOTION}`}>
              <div className="border-b border-border bg-secondary/50 px-4 py-2 text-xs font-semibold text-muted-foreground">Import</div>
              <pre className="overflow-x-auto p-4 text-[13px] font-mono leading-6 text-foreground"><code>{usage}</code></pre>
            </div>
          )}
          {doc.examples.map((ex) => (
            <div key={ex.caption} className={`overflow-hidden rounded-md border border-border bg-card hover:border-primary/40 ${MOTION}`}>
              <div className="border-b border-border bg-secondary/50 px-4 py-2 text-xs font-semibold text-muted-foreground">{ex.caption}</div>
              <pre className="overflow-x-auto p-4 text-[13px] font-mono leading-6 text-foreground"><code>{ex.code}</code></pre>
            </div>
          ))}
        </div>
      </section>

      {/* When to use */}
      <section aria-labelledby="docs-when" className="space-y-4">
        <SectionTitle id="docs-when">When to use</SectionTitle>
        <BulletList items={doc.whenToUse} />
      </section>

      {/* API */}
      {doc.api.length > 0 && (
        <section aria-labelledby="docs-api" className="space-y-5">
          <SectionTitle id="docs-api">API</SectionTitle>
          <p className="text-sm leading-6 text-muted-foreground">
            {name} accepts the following props{doc.api.length > 1 ? ", grouped by sub-component" : ""}. Props marked <span className="text-destructive">*</span> are required.
          </p>
          <div className="space-y-8">
            {doc.api.map((iface) => <ApiTable key={iface.name} iface={iface} />)}
          </div>
        </section>
      )}

      {/* Accessibility */}
      <section aria-labelledby="docs-a11y" className="space-y-4">
        <SectionTitle id="docs-a11y">Accessibility</SectionTitle>
        <BulletList items={doc.accessibility} />
        {doc.keyboard.length > 0 && (
          <div className="space-y-2.5 pt-1">
            <h4 className="text-sm font-semibold text-foreground">Keyboard</h4>
            <div className="overflow-x-auto rounded-md border border-border bg-card">
              <table className="w-full min-w-[320px] border-collapse text-left text-[13px]">
                <thead>
                  <tr className="border-b border-border bg-secondary/50 text-xs text-muted-foreground">
                    <th className="px-4 py-2.5 font-semibold">Key</th>
                    <th className="px-4 py-2.5 font-semibold">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {doc.keyboard.map(([k, a]) => (
                    <tr key={k} className={`border-b border-border/60 last:border-0 hover:bg-secondary/40 ${MOTION}`}>
                      <td className="px-4 py-2.5 align-top"><code className="rounded-md border border-border bg-secondary px-2 py-0.5 font-mono text-xs font-semibold text-foreground">{k}</code></td>
                      <td className="px-4 py-2.5 align-top leading-6 text-muted-foreground break-words">{a}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
