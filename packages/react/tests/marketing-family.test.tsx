import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SiteFooter, PricingCard, BillingToggle, TestimonialCard, StatsStrip, FeatureGrid, LogoCloud, AnnouncementBanner } from "../src";

describe("SiteFooter", () => {
  it("renders labelled nav columns, brand and legal line", () => {
    render(
      <SiteFooter
        brand="GoatUI"
        legal="© 2026 GoatUI"
        columns={[{ title: "Product", links: [{ label: "Docs", href: "/docs" }] }, { title: "Company", links: [{ label: "About", href: "/about" }] }]}
      />
    );
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
    expect(screen.getByRole("navigation", { name: "Product" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "About" })).toHaveAttribute("href", "/about");
    expect(screen.getByText("© 2026 GoatUI")).toBeInTheDocument();
  });
  it("handles no columns", () => {
    render(<SiteFooter columns={[]} />);
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
  });
});

describe("PricingCard", () => {
  it("shows price, period, feature list and action", () => {
    render(<PricingCard name="Pro" price="$12" period="/ month" features={["Unlimited seats", "Priority support"]} action={<button>Choose</button>} />);
    expect(screen.getByText("$12")).toBeInTheDocument();
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
    expect(screen.getByRole("button", { name: "Choose" })).toBeInTheDocument();
    expect(screen.queryByText("Most popular")).toBeNull();
  });
  it("highlights the featured plan", () => {
    const { container } = render(<PricingCard name="Pro" price="$12" features={[]} featured featuredLabel="Best value" />);
    expect(container.firstChild).toHaveClass("border-primary");
    expect(screen.getByText("Best value")).toBeInTheDocument();
  });
});

describe("BillingToggle", () => {
  it("switches with click and arrow keys and reports changes", async () => {
    const onValueChange = vi.fn();
    render(<BillingToggle savingsLabel="Save 20%" onValueChange={onValueChange} />);
    expect(screen.getByRole("radio", { name: "Monthly" })).toBeChecked();
    await userEvent.click(screen.getByRole("radio", { name: /Yearly/ }));
    expect(onValueChange).toHaveBeenLastCalledWith("yearly");
    screen.getByRole("radio", { name: /Yearly/ }).focus();
    await userEvent.keyboard("{ArrowLeft}");
    expect(onValueChange).toHaveBeenLastCalledWith("monthly");
    expect(screen.getByRole("radio", { name: "Monthly" })).toBeChecked();
  });
  it("is controlled when value is set", async () => {
    render(<BillingToggle value="yearly" />);
    await userEvent.click(screen.getByRole("radio", { name: "Monthly" }));
    expect(screen.getByRole("radio", { name: "Yearly" })).toBeChecked();
  });
});

describe("TestimonialCard", () => {
  it("renders quote, caption and rating text alternative", () => {
    const { container } = render(<TestimonialCard quote="Loved it" author="Asha Rao" role="CTO" rating={4} />);
    expect(screen.getByText("Loved it").tagName).toBe("BLOCKQUOTE");
    expect(screen.getByRole("img", { name: "4 out of 5 stars" })).toBeInTheDocument();
    expect(container.querySelectorAll("[data-star].fill-current")).toHaveLength(4);
    expect(screen.getByText("CTO")).toBeInTheDocument();
  });
  it("omits stars without rating and clamps out-of-range", () => {
    const { rerender } = render(<TestimonialCard quote="q" author="A" />);
    expect(screen.queryByRole("img", { name: /stars/ })).toBeNull();
    rerender(<TestimonialCard quote="q" author="A" rating={9} />);
    expect(screen.getByRole("img", { name: "5 out of 5 stars" })).toBeInTheDocument();
  });
});

describe("StatsStrip", () => {
  it("pairs each label with its value in a dl", () => {
    render(<StatsStrip columns={3} items={[{ label: "Users", value: "12k", hint: "monthly" }, { label: "Uptime", value: "99.9%" }]} />);
    expect(screen.getByText("Users").tagName).toBe("DT");
    expect(screen.getByText("12k").tagName).toBe("DD");
    expect(screen.getByText("monthly")).toBeInTheDocument();
  });
});

describe("FeatureGrid", () => {
  it("renders cards or plain items", () => {
    const f = [{ title: "Fast", description: "Very", icon: <i data-testid="ic" /> }, { title: "Small", description: "Tiny" }];
    const { rerender } = render(<FeatureGrid features={f} />);
    expect(screen.getAllByRole("listitem")[0]).toHaveClass("bg-card");
    expect(screen.getByTestId("ic")).toBeInTheDocument();
    rerender(<FeatureGrid features={f} variant="plain" columns={2} />);
    expect(screen.getAllByRole("listitem")[0]).not.toHaveClass("bg-card");
  });
});

describe("LogoCloud", () => {
  it("renders images with alt text, text fallback and links", () => {
    render(<LogoCloud title="Trusted by" logos={[{ name: "Acme", src: "/a.svg" }, { name: "Globex", href: "https://g.example" }]} />);
    expect(screen.getByAltText("Acme")).toHaveAttribute("src", "/a.svg");
    expect(screen.getByRole("link", { name: "Globex" })).toHaveAttribute("href", "https://g.example");
    expect(screen.getByText("Trusted by")).toBeInTheDocument();
  });
});

describe("AnnouncementBanner", () => {
  it("shows message and action, and dismisses", async () => {
    const onDismiss = vi.fn();
    render(<AnnouncementBanner dismissible onDismiss={onDismiss} action={<a href="/new">Read more</a>}>GoatUI 0.2 is out</AnnouncementBanner>);
    expect(screen.getByRole("region", { name: "Announcement" })).toHaveClass("bg-primary");
    expect(screen.getByRole("link", { name: "Read more" })).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Dismiss announcement" }));
    expect(onDismiss).toHaveBeenCalled();
    expect(screen.queryByText("GoatUI 0.2 is out")).toBeNull();
  });
  it("has no dismiss button by default", () => {
    render(<AnnouncementBanner tone="muted">Hi</AnnouncementBanner>);
    expect(screen.queryByRole("button")).toBeNull();
  });
});
