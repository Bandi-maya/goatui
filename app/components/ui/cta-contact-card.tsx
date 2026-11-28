import { HugeiconsIcon } from "@hugeicons/react";
import { Mail01Icon } from "@hugeicons/core-free-icons";

export default function CtaContactCard() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="flex flex-wrap items-center gap-3 rounded-md border border-border bg-card p-3 @xl:p-4">
          <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-secondary"><HugeiconsIcon icon={Mail01Icon} size={18} /></span>
          <div className="min-w-0 grow basis-28">
            <p className="text-sm font-medium break-words">Talk to sales</p>
            <p className="text-xs text-muted-foreground break-words">We reply the same day.</p>
          </div>
          <a href="#" onClick={(e) => e.preventDefault()} className="inline-flex min-h-9 items-center whitespace-nowrap rounded-lg bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-transform duration-150 active:scale-[0.97]">Contact</a>
        </div>
      </div>
    </section>
  );
}
