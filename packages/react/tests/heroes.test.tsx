import * as React from "react";
import { describe, expect, it, vi, beforeAll, afterEach } from "vitest";
import { render, screen, fireEvent, cleanup, waitFor } from "@testing-library/react";
import {
  AuroraHero,
  SpotlightHero,
  GridOrbHero,
  ParticlesHero,
  RotatingWordHero,
  AnnouncementHero,
  WaveHero,
  StarryHero,
  SplitScreenHero,
  ChipMarqueeHero,
  PanelHero,
  LogoCloudHero,
  TypingHero,
  DualToneHero,
  AvatarStackHero,
  RetroGridHero,
  TerminalHero,
} from "../src";

beforeAll(() => {
  class RO {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  (globalThis as unknown as { ResizeObserver: typeof RO }).ResizeObserver = RO;
});
afterEach(cleanup);

const CTA = { primaryLabel: "Get started", secondaryLabel: "Learn more" };

describe("heroes", () => {
  it("AuroraHero renders title, stats and ctas in a named region", () => {
    render(<AuroraHero aria-label="T" title="Effortless" stats={[{ value: "692", label: "Components" }]} {...CTA} />);
    expect(screen.getByRole("region", { name: "T" })).toBeTruthy();
    expect(screen.getByRole("heading", { name: "Effortless" })).toBeTruthy();
    expect(screen.getByText("692")).toBeTruthy();
    expect(screen.getByRole("link", { name: "Get started" })).toBeTruthy();
    expect(screen.getByRole("link", { name: "Learn more" })).toBeTruthy();
  });

  it("SpotlightHero renders badge and rows", () => {
    render(<SpotlightHero aria-label="T" title="One library" badge="v2.0 is live" rows={[{ label: "Effects", value: "12 new" }]} />);
    expect(screen.getByText("v2.0 is live")).toBeTruthy();
    expect(screen.getByText("Effects")).toBeTruthy();
  });

  it("GridOrbHero renders the spec line", () => {
    render(<GridOrbHero aria-label="T" title="On a grid" spec="48px module" />);
    expect(screen.getByText("48px module")).toBeTruthy();
  });

  it("ParticlesHero renders particles", () => {
    const { container } = render(<ParticlesHero aria-label="T" title="Momentum" particleCount={5} />);
    expect(container.querySelectorAll("span.rounded-full").length).toBeGreaterThan(0);
  });

  it("RotatingWordHero cycles words", async () => {
    render(<RotatingWordHero aria-label="T" prefix="Ship" words={["dashboards", "checkouts"]} interval={40} />);
    expect(screen.getAllByText("dashboards").length).toBe(2);
    // The chip index mirrors the cycle; the animated word follows once the exit settles (jsdom limitation).
    await waitFor(() => expect(screen.getByText("checkouts").className).toContain("border-primary"), { timeout: 2000 });
  });

  it("AnnouncementHero captures an email", () => {
    const onSubscribe = vi.fn();
    render(<AnnouncementHero aria-label="T" title="Stay away" onSubscribe={onSubscribe} />);
    fireEvent.change(screen.getByLabelText("Email address"), { target: { value: "a@b.com" } });
    fireEvent.click(screen.getByRole("button", { name: "Notify me" }));
    expect(onSubscribe).toHaveBeenCalledWith("a@b.com");
    expect(screen.getByText("You are on the list.")).toBeTruthy();
  });

  it("WaveHero renders waves", () => {
    const { container } = render(<WaveHero aria-label="T" title="Ride" />);
    expect(container.querySelectorAll("svg").length).toBe(2);
  });

  it("StarryHero renders masthead and stars", () => {
    const { container } = render(<StarryHero aria-label="T" title="Greater" masthead={["GOAT / UI", "EST. 2026"]} starCount={4} />);
    expect(screen.getByText("GOAT / UI")).toBeTruthy();
    expect(container.querySelectorAll("span.rounded-full").length).toBeGreaterThan(0);
  });

  it("SplitScreenHero renders copy", () => {
    render(<SplitScreenHero aria-label="T" title="Paste anywhere" sub="Tokens." />);
    expect(screen.getByText("Tokens.")).toBeTruthy();
  });

  it("ChipMarqueeHero renders chips", () => {
    render(<ChipMarqueeHero aria-label="T" title="One language" chips={["Buttons", "Modals"]} />);
    expect(screen.getAllByText("Buttons").length).toBeGreaterThan(0);
  });

  it("PanelHero renders rows with tags", () => {
    render(<PanelHero aria-label="T" title="In motion" rows={[{ label: "Backgrounds", tag: "New" }]} />);
    expect(screen.getByText("Backgrounds")).toBeTruthy();
    expect(screen.getByText("New")).toBeTruthy();
  });

  it("LogoCloudHero renders logos", () => {
    render(<LogoCloudHero aria-label="T" title="Teams" logos={["Acme", "Lumen"]} />);
    expect(screen.getByText("Acme")).toBeTruthy();
    expect(screen.getByLabelText("Teams using this")).toBeTruthy();
  });

  it("TypingHero shows the typed line", () => {
    render(<TypingHero aria-label="T" title="Fast" line="hello" speed={50} />);
    expect(screen.getByLabelText("hello")).toBeTruthy();
  });

  it("DualToneHero renders both halves", () => {
    render(<DualToneHero aria-label="T" leftTitle="Two tones," rightTitle="one voice" sub="Honest." />);
    expect(screen.getByRole("heading", { name: "Two tones," })).toBeTruthy();
    expect(screen.getByRole("heading", { name: "one voice" })).toBeTruthy();
  });

  it("AvatarStackHero renders avatars, rating and quote", () => {
    render(<AvatarStackHero aria-label="T" title="Loved" avatars={["PK", "+9"]} rating={4.9} ratingText="4.9 from many" quote="Better than our mock." />);
    expect(screen.getByText("PK")).toBeTruthy();
    expect(screen.getByRole("img", { name: "Rated 4.9 out of 5" })).toBeTruthy();
    expect(screen.getByText(/Better than our mock/)).toBeTruthy();
  });

  it("RetroGridHero renders the index line", () => {
    render(<RetroGridHero aria-label="T" title="Old soul" index="Est. 2026" />);
    expect(screen.getByText("Est. 2026")).toBeTruthy();
  });

  it("TerminalHero types lines", async () => {
    const { container } = render(<TerminalHero aria-label="T" title="One command" lines={["$ npx add button", "added Button"]} typeSpeed={5} linePause={30} />);
    await waitFor(() => expect(container.textContent).toContain("added Button"), { timeout: 2000 });
  });

  it("merges className last and forwards ref", () => {
    const ref = React.createRef<HTMLElement>();
    render(<WaveHero ref={ref} aria-label="T" title="Ride" className="custom-x" />);
    expect(ref.current?.className).toContain("custom-x");
  });
});
