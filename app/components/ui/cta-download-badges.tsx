import { HugeiconsIcon } from "@hugeicons/react";
import { Download01Icon } from "@hugeicons/core-free-icons";

export default function CtaDownloadBadges() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <p className="text-sm font-medium break-words">Get the app</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {["iPhone", "Android", "Desktop"].map((n) => (
              <a key={n} href="#" onClick={(e) => e.preventDefault()} className="inline-flex min-h-9 items-center gap-1.5 whitespace-nowrap rounded-lg border border-border px-3 py-1.5 text-xs transition-transform duration-150 active:scale-[0.97]">
                <HugeiconsIcon icon={Download01Icon} size={14} />{n}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
