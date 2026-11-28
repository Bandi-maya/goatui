"use client";

import { useState } from "react";

const CODE = '<script src="/wall.js" data-id="42"></script>';

export default function TestimonialsEmbedCode() {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(CODE); } catch {}
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };
  const b = "rounded-md border border-border px-3 py-1.5 text-left text-xs transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none";
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-xl px-3 py-6 @xl:px-6 @xl:py-10">
        <figure className="rounded-md border border-border bg-card px-4 py-3">
          <blockquote className="text-sm break-words">&ldquo;Set up in an afternoon.&rdquo;</blockquote>
          <figcaption className="mt-1 text-xs text-muted-foreground">Lena</figcaption>
          <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className={`mt-2 ${b}`}>{open ? "Hide embed" : "Embed"}</button>
          {open && (
            <div className="mt-2 rounded-md bg-muted p-2">
              <code className="block text-xs break-all">{CODE}</code>
              <button type="button" onClick={copy} className={`mt-2 bg-background ${b}`}>{copied ? "Copied" : "Copy code"}</button>
            </div>
          )}
        </figure>
        <p role="status" className="sr-only">{copied ? "Code copied" : ""}</p>
      </div>
    </section>
  );
}
