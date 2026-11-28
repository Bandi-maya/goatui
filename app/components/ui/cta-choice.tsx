"use client";

const OPTS = [
  ["For developers", "Copy components straight into your app.", "Browse components"],
  ["For designers", "See every component in light and dark.", "Open the gallery"],
];

export default function CtaChoice() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-3xl px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="grid gap-3 @3xl:grid-cols-2 @xl:gap-4">
          {OPTS.map(([t, d, b]) => (
            <div key={t} className="flex flex-col rounded-md border border-border bg-card p-4 @xl:p-6">
              <h2 className="break-words text-base font-semibold @xl:text-lg">{t}</h2>
              <p className="mt-1 flex-1 text-sm text-muted-foreground">{d}</p>
              <button type="button" className="mt-4 min-h-11 self-start rounded-xl bg-foreground px-4 py-2 text-center text-sm @xl:px-5 font-medium text-background transition-[transform,opacity] duration-150 hover:opacity-90 active:scale-[0.97]">{b}</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
