"use client";

const NAMES = ["Northwind", "Lumen", "Fieldly", "Tidepool", "Kestrel", "Oakline", "Brightwell", "Harbor"];

export default function LogoCloud() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-4xl px-3 py-8 @xl:px-6 @xl:py-12">
        <p className="text-center text-sm text-muted-foreground">Used by teams at</p>
        <ul className="mt-4 grid grid-cols-1 gap-px @sm:grid-cols-2 overflow-hidden rounded-md border border-border bg-border @xl:mt-6 @3xl:grid-cols-4">
          {NAMES.map((n) => (
            <li key={n} className="grid min-h-14 place-items-center break-words text-center bg-card px-3 text-sm font-semibold tracking-tight text-muted-foreground transition-colors duration-150 hover:text-foreground @xl:min-h-20 @xl:text-base">
              {n}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
