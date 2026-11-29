"use client"

import React, { useEffect, useMemo, useRef, useState } from "react"
import Link from "next/link"
import { glassItems } from "@/components/catalog/glass-items"
import { DetailView, DetailFile } from "@/components/catalog/detail-view"
import { catalogItems } from "@/lib/catalog-index"
import { LiveFamily } from "@/components/catalog/family-loaders"

// Every registered Liquid glass TSX component, grouped by family for the sidebar.
const TSX_ITEMS = catalogItems.filter((c) => c.category === "Liquid glass")

// Renders the fixed 800x600 scene scaled down to the available width.
function ScaledFrame({ src, title }: { src: string; title: string }) {
  const box = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(1)
  useEffect(() => {
    const el = box.current
    if (!el) return
    const ro = new ResizeObserver(() => setScale(Math.min(1, el.clientWidth / 800)))
    ro.observe(el)
    setScale(Math.min(1, el.clientWidth / 800))
    return () => ro.disconnect()
  }, [])
  return (
    <div ref={box} className="mx-auto w-full max-w-[800px] overflow-hidden rounded-xl border border-border" style={{ height: 600 * scale }}>
      <iframe src={src} title={title} width={800} height={600} className="block origin-top-left border-0" style={{ transform: `scale(${scale})` }} />
    </div>
  )
}

type Sel = { kind: "demo"; id: string } | { kind: "tsx"; family: string; name: string }

function hashFor(s: Sel) {
  return s.kind === "demo" ? s.id : `c-${s.family}.${s.name}`
}

export default function GlassPage() {
  const [sel, setSel] = useState<Sel>({ kind: "demo", id: glassItems[0]?.id ?? "" })
  useEffect(() => {
    const h = window.location.hash.replace("#", "")
    if (glassItems.some((g) => g.id === h)) setSel({ kind: "demo", id: h })
    else if (h.startsWith("c-")) {
      const [family, name] = h.slice(2).split(".")
      if (TSX_ITEMS.some((t) => t.family === family && t.name === name)) setSel({ kind: "tsx", family, name })
    }
  }, [])
  const [files, setFiles] = useState<DetailFile[]>([{ name: "loading…", code: "" }])
  const curDemo = sel.kind === "demo" ? glassItems.find((g) => g.id === sel.id) || glassItems[0] : null
  useEffect(() => {
    let live = true
    if (sel.kind === "demo") {
      Promise.all([`/goat-glass/${sel.id}${process.env.NODE_ENV === "production" ? "" : ".html"}`, "/goat-glass/glass-engine.js"].map((u) => fetch(u).then((r) => r.text()))).then(([html, eng]) => {
        if (live) setFiles([{ name: `${sel.id}.html`, code: html }, { name: "glass-engine.js", code: eng }])
      }).catch(() => {})
    } else {
      const { family, name } = sel
      Promise.all([fetch(`/catalog-src/${family}.json`).then((r) => r.json()), fetch(`/catalog-src/${family}.css`).then((r) => (r.ok ? r.text() : ""))])
        .then(async ([j, css]) => {
          if (!live) return
          const sa = j.standalone?.[name]
          if (!sa) return setFiles([{ name: `${name}.tsx`, code: j.fns?.[name] || j.full || "" }])
          const extra = await Promise.all((sa.css as string[]).filter((c) => c !== `${family}.css`).map((c) => fetch(`/catalog-src/${c}`).then((r) => (r.ok ? r.text() : "")).then((t) => ({ name: c, code: t }))))
          if (live) setFiles([{ name: `${name}.tsx`, altName: `${name}.jsx`, code: sa.tsx, alt: sa.jsx }, ...(css ? [{ name: `${family}.css`, code: css }] : []), ...extra.filter((e) => e.code)])
        })
        .catch(() => { if (live) setFiles([{ name: "source.tsx", code: "// source unavailable" }]) })
    }
    return () => { live = false }
  }, [sel])

  const families = useMemo(() => {
    const m = new Map<string, typeof TSX_ITEMS>()
    TSX_ITEMS.forEach((t) => m.set(t.family, [...(m.get(t.family) || []), t]))
    return Array.from(m.entries())
  }, [])

  const pick = (s: Sel) => { setSel(s); window.history.replaceState(null, "", `#${hashFor(s)}`) }

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground lg:flex-row">
      <aside className="shrink-0 border-b border-border bg-card p-4 lg:w-64 lg:border-b-0 lg:border-r">
        <Link href="/components" className="mb-4 flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">← Components</Link>
        <p className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Liquid glass demos</p>
        <div className="flex gap-2 overflow-x-auto lg:flex-col lg:gap-0.5 lg:overflow-visible">
          {glassItems.map((g) => (
            <button
              key={g.id}
              onClick={() => pick({ kind: "demo", id: g.id })}
              className={`shrink-0 whitespace-nowrap rounded-lg px-3 py-2 text-left text-sm transition-colors lg:w-full ${sel.kind === "demo" && sel.id === g.id ? "bg-muted font-semibold text-foreground" : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"}`}
            >
              {g.name}
            </button>
          ))}
        </div>
        <p className="px-3 pb-2 pt-4 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">TSX components · {TSX_ITEMS.length}</p>
        <div className="flex flex-col gap-0.5">
          {families.map(([fam, items]) => (
            <div key={fam}>
              <p className="px-3 pb-1 pt-2 text-[11px] font-medium text-muted-foreground">{fam.replace(/^Glass|Family$/g, "")}</p>
              {items.map((t) => (
                <button
                  key={t.id}
                  onClick={() => pick({ kind: "tsx", family: t.family, name: t.name })}
                  className={`w-full rounded-lg px-3 py-1.5 pl-5 text-left text-sm transition-colors ${sel.kind === "tsx" && sel.name === t.name && sel.family === t.family ? "bg-muted font-semibold text-foreground" : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"}`}
                >
                  {t.name}
                </button>
              ))}
            </div>
          ))}
        </div>
      </aside>
      <main className="min-w-0 flex-1 p-4 sm:p-8">
        {curDemo ? (
          <DetailView
            key={curDemo.id}
            title={curDemo.name}
            category="Liquid glass"
            description={curDemo.blurb}
            status="stable"
            fillPreview
            preview={<ScaledFrame src={`/goat-glass/${curDemo.id}${process.env.NODE_ENV === "production" ? "" : ".html"}`} title={curDemo.name} />}
            files={files}
            usage={`<iframe src="/goat-glass/${curDemo.id}" width="800" height="600" />\n\n// shared engine, loaded once by every glass item:\n<script src="/goat-glass/glass-engine.js"></script>`}
            onBack={() => (window.location.href = "/components")}
            backLabel="All components"
            meta={[["Category", "Liquid glass"], ["Engine", "glass-engine.js"], ["Canvas", "800 x 600"]]}
          />
        ) : sel.kind === "tsx" ? (
          <DetailView
            key={`${sel.family}.${sel.name}`}
            title={sel.name}
            category="Liquid glass"
            description={`${sel.name} from the Liquid glass set. Live and interactive, copy the code below.`}
            status="stable"
            preview={<div className="grid min-h-[200px] w-full place-items-center rounded-xl border border-border p-6"><LiveFamily family={sel.family} name={sel.name} /></div>}
            files={files}
            usage={`import { ${sel.name} } from "@/components/catalog/${sel.family}"`}
            onBack={() => (window.location.href = "/components")}
            backLabel="All components"
            meta={[["Category", "Liquid glass"], ["Family", sel.family]]}
          />
        ) : null}
      </main>
    </div>
  )
}
