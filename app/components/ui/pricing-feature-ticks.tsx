import { HugeiconsIcon } from "@hugeicons/react";
import { Tick02Icon, Cancel01Icon } from "@hugeicons/core-free-icons";

const rows = [["Custom domain", true], ["Team roles", true], ["Audit log", false], ["SSO", false]] as const;

export default function PricingFeatureTicks() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <p className="text-sm font-medium">Pro</p>
          <ul className="mt-2 space-y-1.5">
            {rows.map(([n, on]) => (
              <li key={n} className={`flex items-start gap-2 text-sm ${on ? "" : "text-muted-foreground"}`}>
                <HugeiconsIcon icon={on ? Tick02Icon : Cancel01Icon} size={16} className="mt-0.5 shrink-0" />
                <span className="break-words">{n}<span className="sr-only">{on ? ", included" : ", not included"}</span></span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
