import { HugeiconsIcon } from "@hugeicons/react";
import { Tick02Icon } from "@hugeicons/core-free-icons";

const points = ["14 day refund, no questions", "Cancel online in one click", "Keep your files if you leave"];

export default function PricingMoneyBack() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4">
          <p className="text-sm font-medium">Risk free</p>
          <ul className="mt-2 space-y-2">
            {points.map((p) => (
              <li key={p} className="flex items-start gap-2 text-sm text-muted-foreground">
                <HugeiconsIcon icon={Tick02Icon} size={16} className="mt-0.5 shrink-0 text-primary" />
                <span className="min-w-0 break-words">{p}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
