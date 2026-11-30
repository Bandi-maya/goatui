import * as React from "react";
import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { PromoBanner, NewsletterSection, StatsChartSection, StepsSection, HowItWorksGrid, ComparisonSection, TeamGrid, TeamMemberCards, ContactSection, ContactSplitSection, IntegrationGrid, IntegrationCardGrid } from "../src";
import { StatsStripWorker as StatsStrip } from "../src/components/stats-strip-worker";
import { AnnouncementBarWorker as AnnouncementBar } from "../src/components/announcement-bar-worker";
import { NewsletterInlineFormWorker as NewsletterInlineForm } from "../src/components/newsletter-inline-form-worker";

describe("AnnouncementBar", () => {
  it("dismisses when dismissible", () => {
    render(<AnnouncementBar dismissible>Big launch <a href="#">read</a></AnnouncementBar>);
    expect(screen.getByRole("region", { name: "Announcement" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Dismiss announcement" }));
    expect(screen.queryByRole("region")).not.toBeInTheDocument();
  });
});

describe("PromoBanner", () => {
  it("collapses on dismiss", () => {
    render(<PromoBanner actionLabel="See what changed">24 new sections landed.</PromoBanner>);
    const btn = screen.getByRole("button", { name: "Dismiss announcement" });
    expect(btn).not.toHaveAttribute("tabindex", "-1");
    fireEvent.click(btn);
    expect(screen.getByText(/24 new sections/)).toBeInTheDocument(); // stays mounted, collapsed
  });
});

describe("Newsletter", () => {
  it("NewsletterSection captures an email", () => {
    const onSubscribe = vi.fn();
    render(<NewsletterSection onSubscribe={onSubscribe} />);
    fireEvent.change(screen.getByPlaceholderText("Enter your email"), { target: { value: "a@b.com" } });
    fireEvent.click(screen.getByRole("button", { name: "Sign Up" }));
    expect(onSubscribe).toHaveBeenCalledWith("a@b.com");
    expect(screen.getByRole("status")).toHaveTextContent("Thanks for subscribing!");
  });
  it("NewsletterInlineForm captures an email", () => {
    const onSubscribe = vi.fn();
    render(<NewsletterInlineForm onSubscribe={onSubscribe} />);
    fireEvent.change(screen.getByPlaceholderText("you@example.com"), { target: { value: "c@d.com" } });
    fireEvent.click(screen.getByRole("button", { name: "Subscribe" }));
    expect(onSubscribe).toHaveBeenCalledWith("c@d.com");
  });
});

describe("Stats", () => {
  it("StatsStrip renders values and labels", () => {
    render(<StatsStrip title="By the numbers" stats={[{ value: "2.7K", label: "Users" }, { value: "35", label: "Downloads" }]} />);
    expect(screen.getByText("2.7K")).toBeInTheDocument();
    expect(screen.getByText("Downloads")).toBeInTheDocument();
  });
  it("StatsChartSection renders cards with sparkline labels", () => {
    render(<StatsChartSection cards={[{ label: "Active customers", value: "2,318", trend: "4.1%", trendType: "positive", data: [{ value: 1 }, { value: 2 }] }]} />);
    expect(screen.getByText("Active customers")).toBeInTheDocument();
    expect(screen.getByText("4.1%")).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Active customers trend" })).toBeInTheDocument();
  });
});

describe("Steps", () => {
  it("StepsSection numbers steps by default", () => {
    render(<StepsSection steps={[{ title: "STEP 1", description: "Do a thing" }, { title: "FINISH" }]} />);
    expect(screen.getByText("STEP 1")).toBeInTheDocument();
    expect(screen.getByText("1")).toBeInTheDocument();
  });
  it("HowItWorksGrid renders a card per step", () => {
    render(<HowItWorksGrid steps={[{ title: "Install" }, { title: "Configure" }, { title: "Ship" }]} />);
    expect(screen.getByText("How it works")).toBeInTheDocument();
    expect(screen.getByText("Configure")).toBeInTheDocument();
  });
});

describe("ComparisonSection", () => {
  const columns = [{ id: "free", name: "Free" }, { id: "team", name: "Team", note: "Most popular" }];
  const groups = [{ title: "Scheduling", rows: [
    { label: "Users", values: ["1", "Up to 50"] },
    { label: "Round-robin", values: [false, true] },
  ]}];
  it("renders grouped matrix with accessible included/not-included", () => {
    render(<ComparisonSection columns={columns} groups={groups} />);
    expect(screen.getByRole("table")).toBeInTheDocument();
    expect(screen.getByText("Scheduling")).toBeInTheDocument();
    expect(screen.getByText("Most popular")).toBeInTheDocument();
    expect(screen.getByText("Included")).toBeInTheDocument();
    expect(screen.getByText("Not included")).toBeInTheDocument();
  });
});

describe("Team", () => {
  it("TeamGrid renders members with initials fallback", () => {
    render(<TeamGrid members={[{ id: "1", name: "Ada Lovelace", role: "Engineer" }]} />);
    expect(screen.getByText("Ada Lovelace")).toBeInTheDocument();
    expect(screen.getByText("Engineer")).toBeInTheDocument();
  });
  it("TeamMemberCards renders bio and links", () => {
    render(<TeamMemberCards members={[{ id: "1", name: "Grace Hopper", role: "Admiral", bio: "Compiler pioneer", links: [{ label: "GitHub", href: "#gh" }] }]} />);
    expect(screen.getByText("Compiler pioneer")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "GitHub" })).toHaveAttribute("href", "#gh");
  });
});

describe("Contact", () => {
  it("ContactSection sends the message", () => {
    const onSend = vi.fn();
    render(<ContactSection onSend={onSend} />);
    fireEvent.change(screen.getByLabelText("Name"), { target: { value: "Sam" } });
    fireEvent.change(screen.getByLabelText("Email"), { target: { value: "s@x.com" } });
    fireEvent.change(screen.getByLabelText("Message"), { target: { value: "Hello" } });
    fireEvent.click(screen.getByRole("button", { name: "Send Message" }));
    expect(onSend).toHaveBeenCalledWith({ name: "Sam", email: "s@x.com", message: "Hello" });
    expect(screen.getByRole("status")).toBeInTheDocument();
  });
  it("ContactSplitSection renders channels", () => {
    render(<ContactSplitSection channels={[{ label: "Email", value: "hi@goat.dev", href: "mailto:hi@goat.dev" }, { label: "Office", value: "Bengaluru" }]} />);
    expect(screen.getByRole("link", { name: "hi@goat.dev" })).toHaveAttribute("href", "mailto:hi@goat.dev");
    expect(screen.getByText("Office")).toBeInTheDocument();
  });
});

describe("Integrations", () => {
  it("IntegrationGrid renders logo cells with sr names", () => {
    render(<IntegrationGrid integrations={[{ id: "gh", name: "GitHub", logo: <svg /> }, { id: "sl", name: "Slack", logo: <svg /> }]} />);
    expect(screen.getByText("GitHub")).toBeInTheDocument();
    expect(screen.getByText("Slack")).toBeInTheDocument();
  });
  it("IntegrationCardGrid connects an integration", () => {
    const onConnect = vi.fn();
    render(<IntegrationCardGrid integrations={[
      { id: "gh", name: "GitHub", description: "Code hosting", onConnect },
      { id: "sl", name: "Slack", connected: true },
    ]} />);
    fireEvent.click(screen.getByRole("button", { name: "Connect" }));
    expect(onConnect).toHaveBeenCalledWith("gh");
    expect(screen.getByRole("button", { name: "Connected" })).toBeDisabled();
  });
});
