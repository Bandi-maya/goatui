import { HugeiconsIcon } from "@hugeicons/react";
import { Tick02Icon } from "@hugeicons/core-free-icons";

const items = ["30 day refund", "Cancel any time", "No setup fee"];

export default function PricingGuaranteeRow() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <ul className="flex flex-wrap gap-x-4 gap-y-1.5 rounded-md border border-border bg-card p-3 @xl:p-4">
          {items.map((t) => (
            <li key={t} className="flex items-center gap-1.5 whitespace-nowrap text-sm">
              <HugeiconsIcon icon={Tick02Icon} size={14} className="shrink-0" />
              {t}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
