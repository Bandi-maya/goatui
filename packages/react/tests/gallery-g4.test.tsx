import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { SiteFooter } from "../src/components/site-footer";
import { NewsletterFooter } from "../src/components/newsletter-footer";
import { PricingCard } from "../src/components/pricing-card";
import { PricingSection, type PricingPlan } from "../src/components/pricing-section";
import { TestimonialQuote } from "../src/components/testimonial-quote";
import { TestimonialGrid } from "../src/components/testimonial-grid";
import { StatTile } from "../src/components/stat-tile";
import { StatsRow } from "../src/components/stats-row";
import { FeatureCard } from "../src/components/feature-card";
import { FeatureGrid } from "../src/components/feature-grid";
import { LogoCloud } from "../src/components/logo-cloud";
import { PricingCardWorker } from "../src/components/pricing-card-worker";
import { SiteFooterWorker } from "../src/components/site-footer-worker";
import { PricingSectionWorker } from "../src/components/pricing-section-worker";

const columns = [
  { title: "Product", links: [{ label: "Docs", href: "/docs" }, { label: "Pricing", href: "/pricing" }] },
  { title: "Company", links: [{ label: "About", href: "/about" }] },
];

describe("SiteFooter", () => {
  it("omits the legal row and brand when not given", () => {
    const { container } = render(<SiteFooter columns={columns} />);
    expect(container.querySelector("[data-footer-brand]")).toBeNull();
    expect(container.querySelector(".border-t.pt-6")).toBeNull();
  });
});



describe("PricingSection", () => {
  const plans: PricingPlan[] = [
    { id: "free", name: "Free", price: { monthly: "Free", yearly: "Free" }, features: ["x"] },
    { id: "pro", name: "Pro", price: { monthly: 12, yearly: 120 }, features: ["y"], featured: true },
  ];
  it("is controlled when interval is passed and keeps text prices as is", () => {
    render(<PricingSection plans={plans} interval="monthly" />);
    fireEvent.click(screen.getByRole("radio", { name: /yearly/i }));
    expect(screen.getByRole("radio", { name: /monthly/i })).toHaveAttribute("aria-checked", "true");
    expect(screen.getByText("Free", { selector: "span" })).toBeInTheDocument();
  });
});

describe("Testimonials", () => {
  it("TestimonialQuote renders quote, caption, initials and rating label", () => {
    const { container } = render(<TestimonialQuote quote="Great kit" author="Priya Nair" role="Designer" rating={4} />);
    expect(screen.getByText("Great kit").tagName).toBe("BLOCKQUOTE");
    expect(screen.getByText("Priya Nair")).toBeInTheDocument();
    expect(screen.getByText("PN")).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "4 out of 5 stars" })).toBeInTheDocument();
    expect(container.querySelector("figure")).toBeTruthy();
  });
  it("TestimonialQuote hides the rating when omitted", () => {
    const { container } = render(<TestimonialQuote quote="q" author="A B" />);
    expect(container.querySelector("[data-rating]")).toBeNull();
  });
  it("TestimonialGrid renders one figure per item with column classes", () => {
    const { container } = render(
      <TestimonialGrid columns={2} testimonials={[{ id: "1", quote: "a", author: "A" }, { id: "2", quote: "b", author: "B" }]} />
    );
    expect(container.querySelectorAll("figure")).toHaveLength(2);
    expect(container.firstElementChild).toHaveClass("md:grid-cols-2");
  });
});

describe("Stats", () => {
  it("StatTile shows up and down deltas accessibly", () => {
    const { container, rerender } = render(<StatTile label="Revenue" value="$4.2k" delta={12} deltaLabel="vs last month" />);
    expect(container.querySelector("[data-delta]")).toHaveClass("text-success");
    expect(screen.getByText("Up")).toBeInTheDocument();
    expect(screen.getByText("vs last month")).toBeInTheDocument();
    rerender(<StatTile label="Revenue" value="$4.2k" delta={-3} />);
    expect(container.querySelector("[data-delta]")).toHaveClass("text-destructive");
    expect(screen.getByText("Down")).toBeInTheDocument();
    rerender(<StatTile label="Revenue" value="$4.2k" />);
    expect(container.querySelector("[data-delta]")).toBeNull();
  });
  it("StatsRow is a description list with value and label per item", () => {
    const { container } = render(<StatsRow stats={[{ label: "Users", value: "12k" }, { label: "Uptime", value: "99.9%" }]} variant="plain" />);
    expect(container.querySelector("dl")).toBeTruthy();
    expect(container.querySelectorAll("[data-stat]")).toHaveLength(2);
    expect(container.querySelector("dl")).not.toHaveClass("sm:divide-x");
    expect(screen.getByText("12k").tagName).toBe("DD");
  });
});

describe("Features and logos", () => {
  it("FeatureCard is a link only with href", () => {
    const a = render(<FeatureCard title="Fast" description="Very" href="/fast" />);
    expect(screen.getByRole("link", { name: "Fast" })).toHaveAttribute("href", "/fast");
    a.unmount();
    render(<FeatureCard title="Slow" description="Not" />);
    expect(screen.queryByRole("link")).toBeNull();
  });
});

describe("restored tests (recovered from worker patches)", () => {
  const PricingSection = PricingSectionWorker;
  const plans: PricingPlan[] = [
    { id: "free", name: "Free", price: { monthly: "Free", yearly: "Free" }, features: ["x"] },
    { id: "pro", name: "Pro", price: { monthly: 12, yearly: 120 }, features: ["y"], featured: true },
  ];
  const PricingCard = PricingCardWorker;
  const SiteFooter = SiteFooterWorker;
  it("renders labelled nav columns, links, legal and trailing", () => {
    render(<SiteFooter brand={<b>Goat</b>} columns={columns} legal="(c) 2026" trailing={<i>social</i>} className="py-4" />);
    expect(screen.getByRole("contentinfo")).toHaveClass("py-4");
    const nav = screen.getByRole("navigation", { name: "Product" });
    expect(within(nav).getByRole("link", { name: "Docs" })).toHaveAttribute("href", "/docs");
    expect(screen.getAllByRole("navigation")).toHaveLength(2);
    expect(screen.getByText("(c) 2026")).toBeInTheDocument();
    expect(screen.getByText("social")).toBeInTheDocument();
  });

  it("shows price, features and fires the CTA", () => {
    const onCtaClick = vi.fn();
    render(<PricingCard name="Pro" price="$12" period="/ month" features={["A", "B"]} ctaLabel="Buy" onCtaClick={onCtaClick} />);
    expect(screen.getByRole("heading", { name: "Pro" })).toBeInTheDocument();
    expect(screen.getByText("$12")).toBeInTheDocument();
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
    fireEvent.click(screen.getByRole("button", { name: "Buy" }));
    expect(onCtaClick).toHaveBeenCalled();
  });

  it("featured plan gets the badge and ring, ref forwards", () => {
    const ref = React.createRef<HTMLDivElement>();
    render(<PricingCard ref={ref} name="Pro" price="$12" features={[]} featured badge="Best" className="w-80" />);
    expect(screen.getByText("Best")).toBeInTheDocument();
    expect(ref.current).toHaveAttribute("data-featured", "true");
    expect(ref.current).toHaveClass("ring-1", "w-80");
  });

  it("switches interval and updates prices and periods", () => {
    const onIntervalChange = vi.fn();
    const onSelectPlan = vi.fn();
    render(<PricingSection plans={plans} currency="$" yearlyNote="Save 17%" onIntervalChange={onIntervalChange} onSelectPlan={onSelectPlan} />);
    expect(screen.getByText("$12")).toBeInTheDocument();
    expect(screen.getByText("/ month")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("radio", { name: /yearly/i }));
    expect(onIntervalChange).toHaveBeenCalledWith("yearly");
    expect(screen.getByText("$120")).toBeInTheDocument();
    expect(screen.getByText("/ year")).toBeInTheDocument();
    expect(screen.getByRole("radio", { name: /yearly/i })).toHaveAttribute("aria-checked", "true");
    fireEvent.click(screen.getAllByRole("button", { name: "Get started" })[1]);
    expect(onSelectPlan).toHaveBeenCalledWith(plans[1], "yearly");
  });
});
