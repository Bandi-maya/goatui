"use client";

const ITEMS = [
  { q: "We moved our whole docs site over in an afternoon. Nothing broke and the bundle got smaller.", n: "Priya Raman", r: "Frontend lead, Northwind", span: true },
  { q: "Copy, paste, done. It reads like code we would have written ourselves.", n: "Marcus Webb", r: "Indie developer" },
  { q: "Dark mode worked on the first try, which has never happened to me before.", n: "Aiko Tanaka", r: "Design engineer, Lumen" },
  { q: "Our designers finally stopped filing spacing bugs.", n: "Daniel Okafor", r: "Engineering manager, Fieldly" },
  { q: "Small, readable components. I can change anything without fighting the library.", n: "Sofia Marin", r: "Staff engineer, Tidepool", span: true },
];

function initials(n: string) {
  return n.split(" ").map((s) => s[0]).join("");
}

export default function TestimonialsGrid() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-5xl px-3 py-6 @xl:px-6 @xl:py-10">
        <h2 className="max-w-md text-balance break-words text-xl @sm:text-2xl font-semibold tracking-tight @xl:text-4xl">Developers keep it for the boring reasons</h2>
        <ul className="mt-5 grid grid-cols-1 gap-3 @xl:mt-8 @xl:grid-cols-2 @xl:gap-4 @4xl:grid-cols-3">
          {ITEMS.map((t) => (
            <li
              key={t.n}
              className={`group flex flex-col justify-between rounded-md border border-border bg-card p-4 transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-md motion-reduce:transition-none motion-reduce:hover:translate-y-0 @xl:p-6 ${t.span ? "@4xl:col-span-2" : ""}`}
              style={{ transitionTimingFunction: "cubic-bezier(0.23,1,0.32,1)" }}
            >
              <blockquote className={`text-pretty leading-relaxed ${t.span ? "text-base @xl:text-lg" : "text-sm @xl:text-base"}`}>&ldquo;{t.q}&rdquo;</blockquote>
              <figcaption className="mt-4 flex items-center gap-3 @xl:mt-6">
                <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-full bg-secondary text-xs font-semibold text-secondary-foreground">{initials(t.n)}</span>
                <span className="min-w-0">
                  <span className="block break-words text-sm font-medium">{t.n}</span>
                  <span className="block break-words text-xs text-muted-foreground">{t.r}</span>
                </span>
              </figcaption>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
