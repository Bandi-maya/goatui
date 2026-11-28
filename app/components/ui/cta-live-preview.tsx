"use client";

import * as React from "react";

export default function CtaLivePreview() {
  const [name, setName] = React.useState("");
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <label htmlFor="live-name" className="block text-xs text-muted-foreground">Your name</label>
          <input id="live-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Sam" className="mt-1 w-full min-w-0 rounded-lg border border-border bg-background px-2 py-1.5 text-xs" />
          <p className="mt-3 text-xs text-muted-foreground">Preview</p>
          <p role="status" className="rounded-md bg-muted p-2 text-sm break-words">Welcome, {name.trim() || "friend"}. Your trial starts now.</p>
        </div>
      </div>
    </section>
  );
}
