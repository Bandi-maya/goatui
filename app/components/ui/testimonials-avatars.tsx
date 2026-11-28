"use client";

const PEOPLE = ["PR", "MW", "AT", "DO", "SM"];

export default function TestimonialsAvatars() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-2xl px-3 py-8 text-center @xl:px-6 @xl:py-14">
        <div className="flex justify-center -space-x-2" aria-hidden>
          {PEOPLE.map((p) => (
            <span key={p} className="grid size-10 place-items-center rounded-full border-2 border-background bg-secondary text-xs font-semibold">{p}</span>
          ))}
        </div>
        <blockquote className="mt-5 break-words text-balance text-lg font-medium leading-snug tracking-tight @xl:text-2xl">&ldquo;Over 12,000 developers paste from this library every week.&rdquo;</blockquote>
        <p className="mt-3 text-sm text-muted-foreground">Join them. It takes one copy.</p>
      </div>
    </section>
  );
}
