"use client"

import React, { useMemo, useState } from "react"
import { Check, ChevronRight, Code2, Copy, Eye, Monitor, Smartphone, Sparkles, Tablet } from "lucide-react"

export type DetailFile = { name: string; code: string; alt?: string; altName?: string }

type Props = {
  title: string
  category?: string
  description: string
  status?: string
  preview: React.ReactNode
  files: DetailFile[]
  usage?: string
  prompt?: string
  variants?: string[]
  variant?: string
  onVariant?: (v: string) => void
  onBack: () => void
  onPrev?: () => void
  onNext?: () => void
  pos?: string
  prevLabel?: string
  nextLabel?: string
  backLabel?: string
  docs?: React.ReactNode // generated docs sections, rendered above the browse row
  fillPreview?: boolean // preview brings its own full canvas (no dotted stage)
  meta?: [string, string][]
}

function useCopy() {
  const [done, setDone] = useState<string | null>(null)
  const copy = (key: string, text: string) => {
    navigator.clipboard?.writeText(text)
    setDone(key)
    setTimeout(() => setDone((d) => (d === key ? null : d)), 1800)
  }
  return { done, copy }
}

export function DetailView(p: Props) {
  const [tab, setTab] = useState<"preview" | "code">("preview")
  const [file, setFile] = useState(0)
  const [vp, setVp] = useState<"desktop" | "tablet" | "mobile">("desktop")
  const { done, copy } = useCopy()
  const [lang, setLang] = useState<"tsx" | "jsx">("tsx")
  const base = p.files[Math.min(file, p.files.length - 1)] || { name: "", code: "" }
  const cur = lang === "jsx" && base.alt ? { name: base.altName || base.name, code: base.alt } : base
  const hasLang = p.files.some((f) => f.alt)
  const mainFile = p.files[0] ? (lang === "jsx" && p.files[0].alt ? p.files[0].alt : p.files[0].code) : ""
  const lines = useMemo(() => cur.code.split("\n"), [cur.code])
  const prompt =
    p.prompt ||
    `Build a ${p.title} component for a React + Tailwind project.\n\n${p.description}\n\nUse theme tokens (bg-background, text-foreground, border-border, bg-primary), keep it accessible and responsive, and make it work in light and dark themes.\n\nReference implementation (${cur.name}):\n\n\`\`\`\n${cur.code}\n\`\`\``
  const vpW = { desktop: "100%", tablet: "768px", mobile: "375px" }[vp]

  return (
    <div className="mx-auto w-full min-w-0 max-w-6xl">
      {/* Header */}
      <div className="mb-5 flex flex-wrap items-start gap-3">
        <div className="min-w-0 flex-1">
          <button onClick={p.onBack} className="relative mb-2 flex items-center gap-1 text-xs text-muted-foreground after:absolute after:inset-x-0 after:-inset-y-[14px] after:content-[''] transition-colors hover:text-foreground">
            <ChevronRight className="h-3.5 w-3.5 rotate-180" />
            {p.backLabel || "All components"}
          </button>
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="min-w-0 max-w-full break-words text-[clamp(1.375rem,6.4vw,1.625rem)] font-semibold leading-tight tracking-[-0.02em] sm:text-[32px]">{p.title.split(" ").map((w, i) => <React.Fragment key={i}>{i > 0 && " "}{w.split(/(?<=[a-z0-9])(?=[A-Z])/).map((x, j) => <React.Fragment key={j}>{j > 0 && <wbr />}{x}</React.Fragment>)}</React.Fragment>)}</h2>
            {p.category && <span className="rounded-full border border-border px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground">{p.category}</span>}
            {p.status && <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-500">{p.status}</span>}
          </div>
          <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">{p.description}</p>
        </div>
      </div>

      {/* Toolbar */}
      <div className="mb-3 flex flex-wrap items-center gap-3">
        <div className="inline-flex rounded-lg border border-border bg-muted/40 p-0.5 text-sm">
          {([["preview", "Preview", Eye], ["code", "Code", Code2]] as const).map(([id, label, Icon]) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className={`relative flex items-center gap-1.5 rounded-md px-2.5 py-1.5 font-medium after:absolute after:inset-x-0 after:-inset-y-[6px] after:content-[''] sm:px-3 transition-colors ${tab === id ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
            >
              <Icon className="hidden h-3.5 w-3.5 sm:block" />
              {label}
            </button>
          ))}
        </div>
        {tab === "preview" && p.variants && p.variants.length > 1 && (
          <div className="flex max-w-full gap-1 overflow-x-auto">
            {p.variants.map((v) => (
              <button
                key={v}
                onClick={() => p.onVariant?.(v)}
                className={`shrink-0 rounded-full border px-3 py-1 text-xs font-medium capitalize transition-colors ${p.variant === v ? "border-foreground bg-foreground text-background" : "border-border text-muted-foreground hover:text-foreground"}`}
              >
                {v}
              </button>
            ))}
          </div>
        )}
        {tab === "code" && p.files.length > 1 && (
          <div className="flex max-w-full gap-1 overflow-x-auto">
            {p.files.map((f, i) => (
              <button key={f.name} onClick={() => setFile(i)} className={`shrink-0 rounded-md px-2.5 py-1 font-mono text-xs transition-colors ${i === file ? "bg-muted text-foreground" : "text-muted-foreground hover:text-foreground"}`}>
                {f.name}
              </button>
            ))}
          </div>
        )}
        <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
          {tab === "preview" && !p.fillPreview && (
            <div className="hidden items-center gap-1 sm:flex">
              {([["desktop", Monitor], ["tablet", Tablet], ["mobile", Smartphone]] as const).map(([id, Icon]) => (
                <button key={id} onClick={() => setVp(id)} aria-label={id} className={`relative rounded-md p-2 after:absolute after:-inset-x-[2px] after:-inset-y-[6px] after:content-[''] transition-colors ${vp === id ? "bg-muted text-foreground" : "text-muted-foreground hover:text-foreground"}`}>
                  <Icon className="h-4 w-4" />
                </button>
              ))}
            </div>
          )}
          <button onClick={() => copy("prompt", prompt)} aria-label="Copy prompt" className="relative after:absolute after:inset-x-0 after:-inset-y-[2px] after:content-[''] flex h-10 items-center justify-center gap-1.5 rounded-[10px] border border-border bg-card px-3 text-sm font-medium transition-colors duration-150 hover:bg-muted active:scale-[0.97] sm:px-4">
            {done === "prompt" ? <Check className="h-4 w-4 text-emerald-500" /> : <Sparkles className="h-4 w-4" />}
            <span className="text-[13px] sm:text-sm"><span className="sm:hidden">{done === "prompt" ? "Copied" : "Prompt"}</span><span className="hidden sm:inline">{done === "prompt" ? "Copied" : "Copy prompt"}</span></span>
          </button>
        </div>
      </div>

      {/* Canvas / code */}
      {tab === "preview" ? (
        p.fillPreview ? (
          <div className="flex justify-center overflow-hidden rounded-xl bg-muted/20 shadow-[0_0_0_1px_rgba(0,0,0,0.07),0_25px_50px_-12px_rgba(0,0,0,0.18)]"><div className="w-full">{p.preview}</div></div>
        ) : (
          <div
            className="mx-auto flex min-h-0 w-fit min-w-[min(100%,320px)] max-w-full items-center justify-center overflow-auto rounded-xl bg-muted/20 p-0 shadow-[0_0_0_1px_rgba(0,0,0,0.07),0_25px_50px_-12px_rgba(0,0,0,0.18)] sm:p-3"
          >
            <div className="flex w-full items-center justify-center transition-all duration-300" style={{ maxWidth: vpW }}>
              {p.preview}
            </div>
          </div>
        )
      ) : (
        <div className="overflow-hidden rounded-xl bg-card shadow-[0_0_0_1px_rgba(0,0,0,0.07),0_25px_50px_-12px_rgba(0,0,0,0.18)]">
          <div className="flex items-center justify-between border-b border-border px-4 py-2">
            <span className="flex items-center gap-2"><span className="font-mono text-xs text-muted-foreground">{cur.name}</span>
              {hasLang && base.alt && (
                <span className="inline-flex rounded-md border border-border p-0.5 text-[11px]">
                  {(["tsx", "jsx"] as const).map((l) => (
                    <button key={l} onClick={() => setLang(l)} className={`rounded px-2 py-0.5 font-medium uppercase ${lang === l ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground"}`}>{l}</button>
                  ))}
                </span>
              )}
            </span>
            <button onClick={() => copy("code", cur.code)} aria-label="Copy code" className="relative flex h-8 items-center gap-1.5 rounded-lg border border-border bg-card px-2.5 text-xs font-medium transition-colors duration-150 hover:bg-muted active:scale-[0.97] after:absolute after:-inset-y-[6px] after:inset-x-0 after:content-['']">
              {done === "code" ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
              {done === "code" ? "Copied" : "Copy"}
            </button>
          </div>
          <div className="max-h-[560px] overflow-auto py-3 font-mono text-[13px] leading-[1.6] text-foreground/90">
            {lines.map((l, i) => (
              <div key={i} className="flex min-w-max">
                <span className="w-12 shrink-0 select-none pr-4 text-right text-muted-foreground/50">{i + 1}</span>
                <span className="whitespace-pre pr-6">{l || " "}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Usage + details */}
      {((p.usage && !p.docs) || p.meta) && (

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_260px]">
          {p.usage && !p.docs && (
            <section className="min-w-0">
              <h3 className="mb-2 text-sm font-semibold">Usage</h3>
              <pre className="overflow-x-auto rounded-xl border border-border bg-muted/40 p-4 font-mono text-[12.5px] leading-relaxed"><code>{p.usage}</code></pre>
            </section>
          )}
          {p.meta && (
            <section>
              <h3 className="mb-2 text-sm font-semibold">Details</h3>
              <dl className="divide-y divide-border rounded-xl border border-border text-sm">
                {p.meta.map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-3 px-3 py-2">
                    <dt className="text-muted-foreground">{k}</dt>
                    <dd className="text-right font-medium">{v}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}
        </div>
      )}

      {p.docs}

      {/* Browse: always the last block on the page, so docs and examples can slot in above it */}
      {(p.onPrev || p.onNext) && (
        <nav aria-label="Browse components" role="group" className="mt-12 border-t border-border pt-6">
          {p.pos && <p className="mb-4 text-center text-xs tabular-nums text-muted-foreground">{p.pos}</p>}
          <div className="grid grid-cols-1 gap-3 min-[460px]:grid-cols-2">
            {p.onPrev ? (
              <button onClick={p.onPrev} aria-label={p.prevLabel ? `Previous: ${p.prevLabel}` : "Previous component"} className="group flex min-h-11 min-w-0 items-center gap-3 rounded-[10px] text-left transition-transform duration-150 ease-out active:scale-[0.98]">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border bg-card transition-colors group-hover:bg-muted"><ChevronRight className="h-4 w-4 rotate-180" /></span>
                <span className="min-w-0"><span className="block text-xs text-muted-foreground">Previous</span><span className="block text-sm font-medium leading-snug [overflow-wrap:normal] [word-break:normal]">{p.prevLabel}</span></span>
              </button>
            ) : <span className="hidden min-[460px]:block" />}
            {p.onNext ? (
              <button onClick={p.onNext} aria-label={p.nextLabel ? `Next: ${p.nextLabel}` : "Next component"} className="group flex min-h-11 min-w-0 items-center justify-end gap-3 rounded-[10px] text-right transition-transform duration-150 ease-out active:scale-[0.98]">
                <span className="min-w-0"><span className="block text-xs text-muted-foreground">Next</span><span className="block text-sm font-medium leading-snug [overflow-wrap:normal] [word-break:normal]">{p.nextLabel}</span></span>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border bg-card transition-colors group-hover:bg-muted"><ChevronRight className="h-4 w-4" /></span>
              </button>
            ) : <span className="hidden min-[460px]:block" />}
          </div>
        </nav>
      )}
    </div>
  )
}
