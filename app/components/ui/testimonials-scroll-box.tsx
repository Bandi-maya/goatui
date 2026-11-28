"use client";

const ITEMS = [["Fast to adopt.", "Lena"], ["Looks like our own code.", "Omar"], ["Mobile just works.", "Jun"], ["Great defaults.", "Ana"], ["Easy to theme.", "Tom"], ["Docs are clear.", "Ravi"]];

export default function TestimonialsScrollBox() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-xl px-3 py-6 @xl:px-6 @xl:py-10">
        <p className="text-xs text-muted-foreground">{ITEMS.length} quotes, scroll to read</p>
        <div tabIndex={0} role="region" aria-label="Customer quotes" className="mt-2 max-h-56 overflow-y-auto overscroll-contain rounded-md border border-border bg-card focus-visible:outline-2 focus-visible:outline-primary">
          <ul className="divide-y divide-border">
            {ITEMS.map(([q, n]) => (
              <li key={n} className="px-4 py-3">
                <p className="text-sm break-words">&ldquo;{q}&rdquo;</p>
                <p className="mt-1 text-xs text-muted-foreground">{n}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
