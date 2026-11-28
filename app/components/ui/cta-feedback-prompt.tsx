"use client";

import * as React from "react";

export default function CtaFeedbackPrompt() {
  const [text, setText] = React.useState("");
  const [sent, setSent] = React.useState(false);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4 @xl:p-5">
          {sent ? (
            <p role="status" className="text-sm break-words">Thanks. We read every note.</p>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); if (text.trim()) setSent(true); }}>
              <label htmlFor="fb" className="text-sm font-medium">What should we improve?</label>
              <textarea id="fb" rows={3} maxLength={200} value={text} onChange={(e) => setText(e.target.value)} className="mt-2 w-full resize-none rounded-lg border border-border bg-background px-3 py-2 text-sm" />
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <button type="submit" disabled={!text.trim()} className="min-h-10 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-[transform,opacity] duration-150 active:scale-[0.97] disabled:opacity-50">Send</button>
                <span className="text-xs tabular-nums text-muted-foreground">{text.length}/200</span>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
