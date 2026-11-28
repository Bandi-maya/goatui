import { HugeiconsIcon } from "@hugeicons/react";
import { StarIcon } from "@hugeicons/core-free-icons";

export default function TestimonialsCompactRating() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <figure className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <p className="flex items-center gap-1 text-primary" aria-label="5 out of 5 stars">
            {[0, 1, 2, 3, 4].map((i) => <HugeiconsIcon key={i} icon={StarIcon} size={12} />)}
          </p>
          <blockquote className="mt-1 text-sm break-words">Worth every minute we saved.</blockquote>
          <figcaption className="mt-1 text-xs text-muted-foreground break-words">Jo Lin</figcaption>
        </figure>
      </div>
    </section>
  );
}
