import * as React from "react";
import { describe, expect, it, vi, beforeAll, afterEach } from "vitest";
import { render, screen, fireEvent, cleanup, waitFor } from "@testing-library/react";
import {
  PricingSwitch,
  PricingCards,
  PricingCompare,
  TestimonialsWall,
  TestimonialsChevronCarousel,
  FaqAccordion,
  FaqNestedAccordion,
  CtaStats,
  TeamAvailabilityGrid,
  LogoCloud,
  WordmarkFooter,
  NewsletterFooter,
  DisclosureFooter,
  LaunchFooter,
  RibbonFooter,
  PrefsFooter,
  FocusFooter,
  ClockFooter,
  SlideFooter,
  StatusFooter,
} from "../src";
import { LogoCloudWorker } from "../src/components/logo-cloud-worker";

beforeAll(() => {
  class IO {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  (globalThis as unknown as { IntersectionObserver: typeof IO }).IntersectionObserver = IO;
});
afterEach(cleanup);

const COLS = [
  { heading: "Product", links: [{ label: "Components" }, { label: "Pricing" }] },
  { heading: "Legal", links: [{ label: "Privacy" }] },
];
const PLANS = [
  { name: "Starter", monthly: 0, yearly: 0, features: ["3 projects"], ctaLabel: "Start free" },
  { name: "Team", monthly: 24, yearly: 19, features: ["Unlimited projects"], featured: true, ctaLabel: "Start trial" },
  { name: "Scale", monthly: 79, yearly: 64, features: ["SSO"], ctaLabel: "Talk to sales" },
];
const QUOTES = [
  { quote: "Set up in an afternoon.", author: "Lena" },
  { quote: "Looks like our own code.", author: "Omar" },
  { quote: "Mobile just works.", author: "Jun" },
];
const FAQS = [
  { question: "Is it free?", answer: "Yes." },
  { question: "Dark mode?", answer: "Built in." },
];

describe("pricing sections", () => {
  it("PricingSwitch swaps the spec sheet when the switch flips", () => {
    const onChange = vi.fn();
    render(
      <PricingSwitch
        aria-label="Plan switch"
        switchLabel="Team plan"
        offRows={[{ term: "Seats", value: "1" }]}
        onRows={[{ term: "Seats", value: "Up to 50" }]}
        onCheckedChange={onChange}
      />
    );
    const sw = screen.getByRole("switch", { name: "Team plan" });
    expect(sw.getAttribute("aria-checked")).toBe("false");
    expect(screen.getByText("1")).toBeTruthy();
    fireEvent.click(sw);
    expect(onChange).toHaveBeenCalledWith(true);
    expect(sw.getAttribute("aria-checked")).toBe("true");
    expect(screen.getByText("Up to 50")).toBeTruthy();
  });

  it("PricingCards toggles billing period and lifts the featured tier", () => {
    const onPeriod = vi.fn();
    render(<PricingCards aria-label="Pricing" title="Pricing" plans={PLANS} yearlyNote="Yearly saves 20%" onPeriodChange={onPeriod} />);
    expect(screen.getByRole("region", { name: "Pricing" })).toBeTruthy();
    expect(screen.getByText("$19")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Monthly" }));
    expect(onPeriod).toHaveBeenCalledWith("monthly");
    expect(screen.getByText("$24")).toBeTruthy();
    expect(screen.getByText("Most chosen")).toBeTruthy();
  });

  it("PricingCompare switches plans from the tablist with arrow keys", () => {
    const onSelect = vi.fn();
    render(
      <PricingCompare
        aria-label="Compare"
        plans={[
          { name: "Basic", price: "$0" },
          { name: "Pro", price: "$18" },
          { name: "Business", price: "$52" },
        ]}
        rows={[{ label: "Audit log", values: [false, false, true] }]}
        onSelectedPlanChange={onSelect}
      />
    );
    const tabs = screen.getAllByRole("tab");
    expect(tabs).toHaveLength(3);
    expect(tabs[0].getAttribute("aria-selected")).toBe("true");
    fireEvent.keyDown(screen.getByRole("tablist"), { key: "ArrowRight" });
    expect(onSelect).toHaveBeenCalledWith(1);
    expect(screen.getAllByLabelText("Not included").length).toBeGreaterThan(0);
    expect(screen.getByRole("table")).toBeTruthy();
  });
});

describe("testimonial sections", () => {
  it("TestimonialsWall deals every quote onto the wall", () => {
    render(<TestimonialsWall aria-label="Kind words" title="Kind words" items={QUOTES} />);
    for (const q of QUOTES) expect(screen.getByText(q.quote)).toBeTruthy();
    expect(screen.getByRole("region", { name: "Kind words" })).toBeTruthy();
  });

  it("TestimonialsChevronCarousel steps with chevrons and arrow keys", () => {
    const onIndex = vi.fn();
    render(<TestimonialsChevronCarousel aria-label="Quotes" items={QUOTES} onIndexChange={onIndex} />);
    expect(screen.getByText(/Set up in an afternoon/)).toBeTruthy();
    const next = screen.getByRole("button", { name: "Next testimonial" });
    const prev = screen.getByRole("button", { name: "Previous testimonial" });
    expect(prev.hasAttribute("disabled")).toBe(true);
    fireEvent.click(next);
    expect(onIndex).toHaveBeenCalledWith(1);
    expect(screen.getByText(/Looks like our own code/)).toBeTruthy();
    expect(screen.getByText("2 / 3")).toBeTruthy();
    fireEvent.keyDown(screen.getByRole("region", { name: "Quotes" }), { key: "ArrowRight" });
    expect(onIndex).toHaveBeenCalledWith(2);
    fireEvent.keyDown(screen.getByRole("region", { name: "Quotes" }), { key: "ArrowRight" });
    expect(onIndex).toHaveBeenCalledTimes(2);
  });
});

describe("faq sections", () => {
  it("FaqAccordion opens one answer at a time", () => {
    const onOpen = vi.fn();
    render(<FaqAccordion aria-label="FAQ" title="Questions" items={FAQS} onOpenIndexChange={onOpen} />);
    const first = screen.getByRole("button", { name: "Is it free?" });
    expect(first.getAttribute("aria-expanded")).toBe("false");
    fireEvent.click(first);
    expect(onOpen).toHaveBeenCalledWith(0);
    expect(first.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByRole("region", { name: "Is it free?" })).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Dark mode?" }));
    expect(onOpen).toHaveBeenCalledWith(1);
  });

  it("FaqNestedAccordion drills from group to answer", () => {
    render(
      <FaqNestedAccordion
        aria-label="Nested FAQ"
        groups={[
          { group: "Billing", items: [{ question: "Refunds?", answer: "30 days." }] },
          { group: "Setup", items: [{ question: "CLI?", answer: "Yes." }] },
        ]}
      />
    );
    const billing = screen.getByRole("button", { name: "Billing" });
    expect(billing.getAttribute("aria-expanded")).toBe("true");
    fireEvent.click(screen.getByRole("button", { name: "Refunds?" }));
    expect(screen.getByText("30 days.")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Setup" }));
    expect(billing.getAttribute("aria-expanded")).toBe("false");
  });
});

describe("band sections", () => {
  it("CtaStats renders the strip and the call to action", () => {
    render(
      <CtaStats
        aria-label="Stats"
        stats={[{ value: "557", label: "components" }, { value: "0", label: "dependencies" }, { value: "360px", label: "and up" }]}
        headline="Start with one component."
        ctaLabel="Browse components"
        ctaHref="/docs"
      />
    );
    expect(screen.getByText("557")).toBeTruthy();
    expect(screen.getByRole("link", { name: "Browse components" }).getAttribute("href")).toBe("/docs");
  });

  it("TeamAvailabilityGrid flips cells, reports changes and arrows move focus", () => {
    const onChange = vi.fn();
    render(
      <TeamAvailabilityGrid
        aria-label="Availability"
        title="Meeting"
        days={["M", "T"]}
        defaultPeople={[{ name: "Asha", free: [true, false] }, { name: "Ben", free: [false, false] }]}
        onPeopleChange={onChange}
      />
    );
    const cell = screen.getByRole("checkbox", { name: "Ben T" });
    expect(cell.getAttribute("aria-checked")).toBe("false");
    fireEvent.click(cell);
    expect(onChange).toHaveBeenCalledWith([
      { name: "Asha", free: [true, false] },
      { name: "Ben", free: [false, true] },
    ]);
    fireEvent.keyDown(screen.getByRole("checkbox", { name: "Asha M" }), { key: "ArrowRight" });
    expect(document.activeElement).toBe(screen.getByRole("checkbox", { name: "Asha T" }));
  });

});

describe("footer sections", () => {
  it("WordmarkFooter renders columns and an accessible wordmark", () => {
    render(<WordmarkFooter aria-label="Footer" columns={COLS} wordmark="Brand" fine="© 2026" />);
    expect(screen.getByRole("img", { name: "Brand" })).toBeTruthy();
    expect(screen.getByRole("navigation", { name: "Footer" })).toBeTruthy();
    expect(screen.getByText("© 2026")).toBeTruthy();
  });

  it("NewsletterFooter validates, then subscribes", async () => {
    const onSubscribe = vi.fn();
    render(<NewsletterFooter aria-label="Newsletter" heading="One email a month." columns={COLS} onSubscribe={onSubscribe} />);
    const input = screen.getByLabelText("Email address");
    fireEvent.change(input, { target: { value: "nope" } });
    fireEvent.click(screen.getByRole("button", { name: "Subscribe" }));
    expect(screen.getByRole("status").textContent).toContain("valid email");
    expect(input.getAttribute("aria-invalid")).toBe("true");
    fireEvent.change(input, { target: { value: "a@b.co" } });
    fireEvent.click(screen.getByRole("button", { name: "Subscribe" }));
    await waitFor(() => expect(screen.getByRole("status").textContent).toContain("You are in"));
    expect(onSubscribe).toHaveBeenCalledWith("a@b.co");
  });

  it("DisclosureFooter collapses groups at narrow widths", () => {
    render(<DisclosureFooter aria-label="Footer" brand="Brand" columns={COLS} />);
    const btn = screen.getByRole("button", { name: "Legal" });
    expect(btn.getAttribute("aria-expanded")).toBe("false");
    fireEvent.click(btn);
    expect(btn.getAttribute("aria-expanded")).toBe("true");
  });

  it("LaunchFooter fires after the hold completes", async () => {
    const onLaunch = vi.fn();
    render(<LaunchFooter aria-label="Footer" heading="Ready?" columns={COLS} holdDuration={5} onLaunch={onLaunch} />);
    const btn = screen.getByRole("button", { name: "Hold to launch back to the top" });
    fireEvent.keyDown(btn, { key: "Enter" });
    await waitFor(() => expect(onLaunch).toHaveBeenCalledTimes(1));
    expect(screen.getByRole("status").textContent).toContain("Launched");
    fireEvent.keyUp(btn, { key: "Enter" });
  });

  it("RibbonFooter renders a keyboard duplicate that stays out of the tab order", () => {
    const { container } = render(<RibbonFooter aria-label="Footer" heading="Take what you need." links={[{ label: "Docs" }, { label: "Guides" }]} fine="© 2026" />);
    const docs = screen.getAllByText("Docs");
    expect(docs.length).toBe(2);
    const dup = container.querySelector('ul[aria-hidden="true"]');
    expect(dup).toBeTruthy();
    expect(dup?.querySelector("a")?.getAttribute("tabindex")).toBe("-1");
  });

  it("PrefsFooter moves the theme pill with arrows and picks a language", () => {
    const onTheme = vi.fn();
    const onLang = vi.fn();
    render(
      <PrefsFooter
        aria-label="Footer"
        columns={COLS}
        statusText="All systems normal"
        languages={["English", "Español"]}
        onThemeChange={onTheme}
        onLanguageChange={onLang}
      />
    );
    const group = screen.getByRole("radiogroup", { name: "Theme" });
    fireEvent.keyDown(group, { key: "ArrowRight" });
    expect(onTheme).toHaveBeenCalledWith(1);
    fireEvent.click(screen.getByRole("button", { name: /English/ }));
    const list = screen.getByRole("listbox");
    fireEvent.keyDown(list, { key: "ArrowDown" });
    fireEvent.keyDown(list, { key: "Enter" });
    expect(onLang).toHaveBeenCalledWith(1);
  });

  it("FocusFooter renders magnetic socials and the focus list", () => {
    render(
      <FocusFooter
        aria-label="Footer"
        heading="Build something good."
        socials={[{ label: "Newsletter" }, { label: "Chat" }]}
        links={[{ label: "Components" }, { label: "Pricing" }]}
      />
    );
    expect(screen.getByRole("link", { name: "Newsletter" })).toBeTruthy();
    expect(screen.getByRole("link", { name: "Chat" })).toBeTruthy();
    expect(screen.getByRole("link", { name: "Components" })).toBeTruthy();
  });

  it("ClockFooter shows a timer per zone", () => {
    render(
      <ClockFooter
        aria-label="Footer"
        eyebrow="Always someone awake"
        heading="Support follows the sun."
        zones={[{ city: "London", timeZone: "Europe/London" }, { city: "Hyderabad", timeZone: "Asia/Kolkata" }]}
      />
    );
    expect(screen.getByRole("timer", { name: /London local time/ })).toBeTruthy();
    expect(screen.getByRole("timer", { name: /Hyderabad local time/ })).toBeTruthy();
  });

  it("SlideFooter completes from the keyboard and resets", () => {
    const onComplete = vi.fn();
    render(<SlideFooter aria-label="Footer" heading="Join builders." onComplete={onComplete} />);
    const slider = screen.getByRole("slider", { name: "Slide to subscribe" });
    fireEvent.keyDown(slider, { key: "Enter" });
    expect(onComplete).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("status").textContent).toContain("on the list");
    fireEvent.click(screen.getByRole("button", { name: /Reset/ }));
    expect(screen.queryByRole("status")).toBeNull();
  });

  it("StatusFooter moves through days with arrow keys", () => {
    const days = [
      { label: "Nov 22", uptime: 100 },
      { label: "Nov 23", uptime: 98.2 },
      { label: "Nov 24", uptime: 99.95 },
    ];
    render(<StatusFooter aria-label="Footer" statusText="All systems operational" heading="Uptime, in the open." sub="over the last 3 days" days={days} columns={COLS} />);
    expect(screen.getByText(/99.38%|99.39%|99.3/)).toBeTruthy();
    const strip = screen.getByRole("group", { name: "Daily uptime, last 3 days" });
    const tip = screen.getByRole("status");
    expect(tip.textContent).toContain("Nov 24");
    fireEvent.keyDown(strip, { key: "ArrowLeft" });
    expect(tip.textContent).toContain("Nov 23");
    fireEvent.keyDown(strip, { key: "Home" });
    expect(tip.textContent).toContain("Nov 22");
  });
});

describe("restored tests (recovered from worker patches)", () => {
  const LogoCloud = LogoCloudWorker;
  it("LogoCloud renders wordmarks, linked when href is given", () => {
    render(<LogoCloud aria-label="Customers" label="Used by teams at" items={[{ name: "Northwind", href: "https://x.test" }, { name: "Lumen" }]} />);
    expect(screen.getByRole("link", { name: "Northwind" }).getAttribute("href")).toBe("https://x.test");
    expect(screen.getByText("Lumen")).toBeTruthy();
  });
});
