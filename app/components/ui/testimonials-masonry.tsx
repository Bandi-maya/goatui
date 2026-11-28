"use client";

const ITEMS = [
  ["Set up in an afternoon.", "Lena"],
  ["We replaced three tools with this one and our onboarding emails went from a chore to a one-click task for the whole team.", "Omar"],
  ["Looks like our own code.", "Jun"],
  ["Support answered in minutes, and the fix shipped the same day.", "Ana"],
  ["Great defaults.", "Ravi"],
];

export default function TestimonialsMasonry() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-2xl px-3 py-6 @xl:px-6 @xl:py-10">
        <ul className="columns-1 gap-3 @xl:columns-2">
          {ITEMS.map(([q, n]) => (
            <li key={n} className="mb-3 break-inside-avoid rounded-md border border-border bg-card p-3 @xl:p-4">
              <p className="text-sm break-words">&ldquo;{q}&rdquo;</p>
              <p className="mt-2 text-xs text-muted-foreground">{n}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
