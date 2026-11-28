"use client";

const ROW = [
  ["Fast to adopt, easy to trust.", "Lena K."],
  ["Replaced three internal components in a day.", "Omar S."],
  ["Finally a library that respects my theme.", "Jun P."],
  ["The code is short enough to read in one go.", "Ana R."],
  ["My team stopped asking for custom variants.", "Tobias W."],
];

export default function TestimonialsMarquee() {
  const items = [...ROW, ...ROW];
  return (
    <section className="@container w-full overflow-hidden py-6 text-foreground @xl:py-10">
      <h2 className="px-3 text-balance break-words text-xl @sm:text-2xl font-semibold tracking-tight @xl:px-6 @xl:text-3xl">What people say</h2>
      <div
        className="group mt-4 flex w-max gap-3 hover:[animation-play-state:paused] motion-reduce:w-auto motion-reduce:flex-wrap motion-reduce:animate-none @xl:mt-6 @xl:gap-4"
        style={{ animation: "gu-marquee 40s linear infinite" }}
      >
        {items.map(([q, n], i) => (
          <figure key={i} aria-hidden={i >= ROW.length} className="w-60 shrink-0 rounded-md border border-border bg-card p-4 @xl:w-72 @xl:p-5">
            <blockquote className="text-sm leading-relaxed">&ldquo;{q}&rdquo;</blockquote>
            <figcaption className="mt-3 text-xs text-muted-foreground">{n}</figcaption>
          </figure>
        ))}
      </div>
      <style>{`@keyframes gu-marquee{to{transform:translateX(-50%)}}`}</style>
    </section>
  );
}
