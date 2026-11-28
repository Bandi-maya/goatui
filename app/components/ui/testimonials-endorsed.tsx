import { HugeiconsIcon } from "@hugeicons/react";
import { Tick02Icon } from "@hugeicons/core-free-icons";

export default function TestimonialsEndorsed() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <figure className="rounded-md border border-border bg-card p-4">
          <blockquote className="text-sm break-words">&ldquo;Switching took an afternoon and paid off immediately.&rdquo;</blockquote>
          <figcaption className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
            <span className="font-medium">Hana Ito</span>
            <span className="inline-flex items-center gap-1 text-muted-foreground"><HugeiconsIcon icon={Tick02Icon} size={14} className="text-primary" />Verified buyer</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
