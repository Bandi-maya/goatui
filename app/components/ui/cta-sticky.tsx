"use client";

export default function CtaSticky() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-2xl px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4 @xl:p-5">
          <div className="flex flex-col gap-3 @xl:flex-row @xl:items-center @xl:justify-between @xl:gap-5">
            <div className="min-w-0">
              <p className="text-sm font-medium">Ready when you are</p>
              <p className="text-sm text-muted-foreground">Start with a free component today.</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button type="button" className="min-h-11 rounded-xl bg-primary px-5 text-sm font-medium text-primary-foreground transition-[transform,opacity] duration-150 hover:opacity-90 active:scale-[0.97]">Get started</button>
              <button type="button" className="min-h-11 rounded-md border border-border px-5 text-sm font-medium transition-[transform,background-color] duration-150 hover:bg-secondary active:scale-[0.97]">Learn more</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
