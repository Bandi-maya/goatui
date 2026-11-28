"use client";

export default function CtaVisual() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-4xl px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="grid overflow-hidden rounded-md border border-border bg-card @3xl:grid-cols-2">
          <div className="p-5 @xl:p-8">
            <h2 className="break-words text-balance text-xl font-semibold tracking-tight @sm:text-2xl @xl:text-3xl">See it on your own page</h2>
            <p className="mt-2 text-sm text-muted-foreground @xl:text-base">Copy a section, paste it, and check it against your real content.</p>
            <button type="button" className="mt-5 min-h-11 rounded-xl bg-primary px-5 text-sm font-medium text-primary-foreground transition-[transform,opacity] duration-150 hover:opacity-90 active:scale-[0.97]">Open the gallery</button>
          </div>
          <div aria-hidden className="relative min-h-32 border-t border-border bg-secondary @3xl:border-l @3xl:border-t-0">
            <div className="absolute inset-4 space-y-2 @xl:inset-6">
              <div className="h-3 w-1/3 rounded-full bg-border" />
              <div className="h-8 rounded-lg bg-card shadow-sm" />
              <div className="grid grid-cols-3 gap-2">
                <div className="h-14 rounded-lg bg-card shadow-sm" />
                <div className="h-14 rounded-lg bg-primary" />
                <div className="h-14 rounded-lg bg-card shadow-sm" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
