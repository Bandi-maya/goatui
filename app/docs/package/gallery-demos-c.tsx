"use client";

import * as React from "react";
import { AnnouncementBanner, BillingToggle, Button, FeatureGrid, LogoCloud, PricingCard, SiteFooter, StatsStrip, TestimonialCard } from "@goatui/react";

function PricingDemo() {
  const [period, setPeriod] = React.useState<"monthly" | "yearly">("monthly");
  const yearly = period === "yearly";
  return (
    <div className="space-y-5">
      <BillingToggle value={period} onValueChange={setPeriod} savingsLabel="Save 20%" />
      <div className="grid max-w-2xl gap-4 sm:grid-cols-2">
        <PricingCard name="Starter" price={yearly ? "$7" : "$9"} period="/ month" description="For side projects." features={["3 projects", "Community support"]} action={<Button variant="outline" className="w-full">Start free</Button>} />
        <PricingCard featured name="Pro" price={yearly ? "$19" : "$24"} period="/ month" description="For teams." features={["Unlimited projects", "Priority support", "SSO"]} action={<Button className="w-full">Choose Pro</Button>} />
      </div>
    </div>
  );
}

/** Demos keyed by docs slug: Footers, Pricing, Testimonials, Stats, Features, Logos, Banners. */
export const GALLERY_DEMOS_C: Record<string, () => React.ReactElement> = {
  "site-footer": () => (
    <SiteFooter
      brand="GoatUI: copy-paste components for React."
      legal="© 2026 GoatUI"
      columns={[
        { title: "Product", links: [{ label: "Docs", href: "#" }, { label: "Components", href: "#" }] },
        { title: "Company", links: [{ label: "About", href: "#" }, { label: "Contact", href: "#" }] },
      ]}
    />
  ),
  "pricing-card": () => <PricingDemo />,
  "billing-toggle": () => <BillingToggle savingsLabel="Save 20%" />,
  "testimonial-card": () => (
    <div className="max-w-sm"><TestimonialCard quote="We replaced three UI kits with GoatUI and cut our build time in half." author="Asha Rao" role="CTO, Acme" rating={5} /></div>
  ),
  "stats-strip": () => <StatsStrip items={[{ label: "Active users", value: "12k", hint: "per month" }, { label: "Components", value: "140" }, { label: "Uptime", value: "99.9%" }, { label: "Themes", value: "8" }]} />,
  "feature-grid": () => (
    <FeatureGrid columns={3} features={[
      { title: "Fast", description: "No runtime you do not use." },
      { title: "Themeable", description: "Eight themes from design tokens." },
      { title: "Accessible", description: "Keyboard and screen reader tested." },
    ]} />
  ),
  "logo-cloud": () => <LogoCloud title="Trusted by teams at" logos={[{ name: "Acme" }, { name: "Globex" }, { name: "Initech" }, { name: "Umbrella" }]} />,
  "announcement-banner": () => (
    <div className="grid gap-3">
      <AnnouncementBanner dismissible action={<a href="#">Read more</a>}>GoatUI 0.2 is out</AnnouncementBanner>
      <AnnouncementBanner tone="muted">Scheduled maintenance on Friday</AnnouncementBanner>
    </div>
  ),
};
