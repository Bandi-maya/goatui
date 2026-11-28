"use client";

import * as React from "react";

export default function FaqCopyQuestionLink() {
  const [copied, setCopied] = React.useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText("https://example.com/faq#install");
    } catch {
      /* clipboard may be blocked; still show feedback */
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <p className="text-sm font-medium break-words">How do I install it?</p>
          <p className="mt-1 text-sm text-muted-foreground break-words">Copy the file and import it.</p>
          <button type="button" onClick={copy} className="mt-2 min-h-8 whitespace-nowrap rounded-lg border border-border px-3 text-xs transition-transform duration-150 active:scale-[0.97] motion-reduce:transition-none">{copied ? "Link copied" : "Copy link"}</button>
        </div>
      </div>
    </section>
  );
}
