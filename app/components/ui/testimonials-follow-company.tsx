"use client";

import * as React from "react";

export default function TestimonialsFollowCompany() {
  const [on, setOn] = React.useState(false);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <figure className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <blockquote className="text-sm break-words">&ldquo;We shipped twice as fast.&rdquo;</blockquote>
          <figcaption className="mt-1 text-xs text-muted-foreground break-words">Northwind, 120 followers</figcaption>
          <button type="button" aria-pressed={on} onClick={() => setOn(!on)} className={`mt-2 min-h-8 whitespace-nowrap rounded-lg border px-3 text-xs transition-[transform,background-color] duration-150 active:scale-[0.97] motion-reduce:transition-none ${on ? "border-transparent bg-primary text-primary-foreground" : "border-border"}`}>{on ? "Following" : "Follow"}</button>
          <p role="status" className="mt-1 text-xs text-muted-foreground">{on ? "121 followers" : "120 followers"}</p>
        </figure>
      </div>
    </section>
  );
}
