"use client";

import * as React from "react";

export default function PricingStudentToggle() {
  const [student, setStudent] = React.useState(false);
  const price = student ? 6 : 12;
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4 @xl:p-5">
          <p className="text-sm font-medium">Pro plan</p>
          <p className="mt-1 text-2xl font-semibold tabular-nums">${price}<span className="text-xs font-normal text-muted-foreground">/mo</span></p>
          <label className="mt-3 flex min-h-10 cursor-pointer items-center gap-2 text-sm">
            <input type="checkbox" checked={student} onChange={(e) => setStudent(e.target.checked)} className="size-4 shrink-0 accent-[hsl(var(--primary))]" />
            <span className="min-w-0 break-words">I am a student</span>
          </label>
          <p role="status" className="mt-1 min-h-4 text-xs text-muted-foreground break-words">{student ? "Half price applied." : ""}</p>
        </div>
      </div>
    </section>
  );
}
