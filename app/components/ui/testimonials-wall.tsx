"use client";

const COLS = [
  [["Swapped our table in ten minutes.", "Lena K."], ["The spacing is right out of the box. We changed almost nothing and shipped.", "Omar S."], ["Clean source.", "Jun P."]],
  [["I read the whole component before pasting. Nothing surprising in there.", "Ana R."], ["Works in light and dark.", "Tobias W."], ["Our QA found zero layout bugs on phones, which is a first.", "Ivy M."]],
  [["Great defaults.", "Rafael D."], ["We keep a folder of the ones we use. It is getting big.", "Mei L."], ["Small enough to own, good enough to trust.", "Karim B."]],
];

export default function TestimonialsWall() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-5xl px-3 py-6 @xl:px-6 @xl:py-10">
        <h2 className="text-balance break-words text-xl @sm:text-2xl font-semibold tracking-tight @xl:text-3xl">Kind words</h2>
        <div className="mt-4 grid grid-cols-1 gap-3 @xl:mt-6 @xl:grid-cols-2 @xl:gap-4 @4xl:grid-cols-3">
          {COLS.map((col, i) => (
            <div key={i} className={`flex flex-col gap-3 @xl:gap-4 ${i === 2 ? "@xl:max-@4xl:hidden" : ""}`}>
              {col.map(([q, n]) => (
                <figure key={n} className="rounded-md border border-border bg-card p-4">
                  <blockquote className="text-sm leading-relaxed">{q}</blockquote>
                  <figcaption className="mt-2.5 text-xs text-muted-foreground">{n}</figcaption>
                </figure>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
