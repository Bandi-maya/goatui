import { HugeiconsIcon } from "@hugeicons/react";
import { ChevronRightIcon } from "@hugeicons/core-free-icons";

export default function CtaLinkPair() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <a href="#" onClick={(e) => e.preventDefault()} className="inline-flex min-h-9 items-center whitespace-nowrap rounded-lg bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground transition-transform duration-150 active:scale-[0.97]">Get started</a>
          <a href="#" onClick={(e) => e.preventDefault()} className="inline-flex min-h-9 items-center gap-1 whitespace-nowrap text-sm underline-offset-2 hover:underline">Learn more<HugeiconsIcon icon={ChevronRightIcon} size={14} /></a>
        </div>
      </div>
    </section>
  );
}
