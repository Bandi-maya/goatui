import * as React from "react";
import { describe, expect, it, beforeAll, afterEach } from "vitest";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import {
  FeatureGrid,
  BentoFeatureGrid,
  FeatureIconList,
  AlternatingFeatureRows,
  FeatureComparisonStrip,
  SectionHeader,
  SectionHeaderAction,
  CtaBanner,
  CtaBannerSplit,
  CtaBannerPanel,
  StatsBand,
  ProcessSteps,
} from "../src";
import { FeatureGridWorker } from "../src/components/feature-grid-worker";

beforeAll(() => {
  class IO {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  (globalThis as unknown as { IntersectionObserver: typeof IO }).IntersectionObserver = IO;
});
afterEach(cleanup);

const ITEMS = [
  { title: "Fast", description: "Ships in seconds" },
  { title: "Typed", description: "End to end types" },
  { title: "Themed", description: "Token driven" },
];

describe("feature sections", () => {

  it("BentoFeatureGrid applies wide and tall span classes", () => {
    const { container } = render(
      <BentoFeatureGrid
        aria-label="BF"
        items={[{ title: "Main", span: "wide" }, { title: "Side", span: "tall" }, { title: "Small" }]}
      />
    );
    expect(container.querySelector(".sm\\:col-span-2")).toBeTruthy();
    expect(container.querySelector(".sm\\:row-span-2")).toBeTruthy();
    expect(screen.getByText("Small")).toBeTruthy();
  });

  it("FeatureIconList renders divided items and a primary cta", () => {
    render(
      <FeatureIconList aria-label="FIL" title="Why us" items={ITEMS} primaryCta={{ label: "Start now", href: "/start" }} />
    );
    expect(screen.getByRole("heading", { name: "Why us" })).toBeTruthy();
    expect(screen.getByRole("link", { name: /Start now/ }).getAttribute("href")).toBe("/start");
    expect(screen.getByText("Token driven")).toBeTruthy();
  });

  it("AlternatingFeatureRows renders rows with bullets and media slot", () => {
    render(
      <AlternatingFeatureRows
        aria-label="AFR"
        rows={[
          { title: "Collect", description: "Gather it", bullets: ["One", "Two"], media: <div data-testid="m1" /> },
          { title: "Ship", media: <div data-testid="m2" /> },
        ]}
      />
    );
    expect(screen.getByText("Collect")).toBeTruthy();
    expect(screen.getByText("Two")).toBeTruthy();
    expect(screen.getByTestId("m2")).toBeTruthy();
  });

  it("FeatureComparisonStrip marks included and missing features per column", () => {
    render(
      <FeatureComparisonStrip
        aria-label="FCS"
        usLabel="Goat"
        themLabel="Others"
        items={[{ label: "Dark mode", us: true, them: false }, { label: "Docs", us: true, them: true }]}
      />
    );
    expect(screen.getByText("Goat")).toBeTruthy();
    expect(screen.getAllByText(/Included:/).length).toBe(3);
    expect(screen.getAllByText(/Not included:/).length).toBe(1);
    const crossed = screen.getAllByText("Dark mode")[1];
    expect(crossed.className).toContain("line-through");
  });

  it("SectionHeader renders eyebrow pill, title and action link", () => {
    render(<SectionHeader aria-label="SH" eyebrow="New" title="A header" sub="Copy" actionLabel="View all" actionHref="/all" />);
    expect(screen.getByText("New").className).toContain("rounded-full");
    expect(screen.getByRole("heading", { name: "A header" })).toBeTruthy();
    expect(screen.getByRole("link", { name: /View all/ }).getAttribute("href")).toBe("/all");
  });

  it("SectionHeaderAction fires cta click handlers", () => {
    let clicked = 0;
    render(
      <SectionHeaderAction
        aria-label="SHA"
        title="Docs"
        primaryCta={{ label: "Open", onClick: () => { clicked += 1; } }}
        secondaryCta={{ label: "Later", href: "#" }}
      />
    );
    fireEvent.click(screen.getByRole("link", { name: /Open/ }));
    expect(clicked).toBe(1);
    expect(screen.getByRole("link", { name: "Later" })).toBeTruthy();
  });

  it("CtaBanner centers copy with a cta pair", () => {
    render(
      <CtaBanner aria-label="CB" eyebrow="Beta" title="Try it" sub="Free tier" primaryCta={{ label: "Join" }} secondaryCta={{ label: "Docs" }} />
    );
    expect(screen.getByRole("region", { name: "CB" })).toBeTruthy();
    expect(screen.getByRole("heading", { name: "Try it" })).toBeTruthy();
    expect(screen.getByRole("link", { name: /Join/ })).toBeTruthy();
    expect(screen.getByRole("link", { name: "Docs" })).toBeTruthy();
  });

  it("CtaBannerSplit renders a bordered strip with side actions", () => {
    render(<CtaBannerSplit aria-label="CBS" title="Ready?" primaryCta={{ label: "Go" }} />);
    const region = screen.getByRole("region", { name: "CBS" });
    expect(region.className).toContain("border-y");
    expect(screen.getByRole("link", { name: /Go/ })).toBeTruthy();
  });

  it("CtaBannerPanel uses inverse buttons on the primary panel", () => {
    render(<CtaBannerPanel aria-label="CBP" title="Panel" primaryCta={{ label: "Buy" }} />);
    const cta = screen.getByRole("link", { name: /Buy/ });
    expect(cta.className).toContain("bg-primary-foreground");
    expect(screen.getByRole("region", { name: "CBP" }).querySelector(".bg-primary")).toBeTruthy();
  });

  it("StatsBand exposes final values to screen readers with labels", () => {
    render(
      <StatsBand
        aria-label="SB"
        items={[
          { value: 99.9, decimals: 1, suffix: "%", label: "Uptime" },
          { value: 12, suffix: "k", label: "Users" },
        ]}
      />
    );
    expect(screen.getByText("99.9%")).toBeTruthy();
    expect(screen.getByText("12k")).toBeTruthy();
    expect(screen.getByText("Uptime")).toBeTruthy();
  });

  it("ProcessSteps renders an ordered list of numbered steps", () => {
    render(
      <ProcessSteps
        aria-label="PS"
        title="How it works"
        steps={[{ title: "Install" }, { title: "Configure", description: "One file" }, { title: "Ship" }]}
      />
    );
    const list = screen.getByRole("list");
    expect(list.tagName).toBe("OL");
    expect(screen.getByText("1")).toBeTruthy();
    expect(screen.getByText("Configure")).toBeTruthy();
    expect(screen.getByText("One file")).toBeTruthy();
  });
});

describe("restored tests (recovered from worker patches)", () => {
  const FeatureGrid = FeatureGridWorker;
  it("FeatureGrid renders heading and item tiles in a named region", () => {
    render(<FeatureGrid aria-label="FG" title="Everything included" items={ITEMS} />);
    expect(screen.getByRole("region", { name: "FG" })).toBeTruthy();
    expect(screen.getByRole("heading", { name: "Everything included" })).toBeTruthy();
    expect(screen.getByText("Fast")).toBeTruthy();
    expect(screen.getByText("End to end types")).toBeTruthy();
  });
});
