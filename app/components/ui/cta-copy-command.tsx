"use client";

import * as React from "react";

const cmd = "npx goatui add button";

export default function CtaCopyCommand() {
  const [copied, setCopied] = React.useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(cmd); } catch {}
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <p className="text-sm font-medium">Get started in one line</p>
        <div className="mt-2 flex flex-wrap items-center gap-2 rounded-md border border-border bg-card p-2">
          <code className="min-w-0 flex-1 break-all px-1 text-xs">{cmd}</code>
          <button type="button" onClick={copy} className="min-h-9 rounded-lg bg-primary px-3 text-xs font-medium text-primary-foreground transition-[transform,opacity] duration-150 hover:opacity-90 active:scale-[0.96]">
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
        <p role="status" className="sr-only">{copied ? "Command copied" : ""}</p>
      </div>
    </section>
  );
}
