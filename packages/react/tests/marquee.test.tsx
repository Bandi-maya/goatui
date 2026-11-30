import * as React from "react";
import { describe, expect, it, vi, beforeAll, afterEach } from "vitest";
import { render, screen, fireEvent, cleanup, act } from "@testing-library/react";
import {
  LogoFlipWall,
  DiagonalImageMarquee,
  StatTickerMarquee,
  TestimonialCardsMarquee,
  ScoreTickerMarquee,
  AnnouncementRotator,
  ShortcutsMarquee,
  WorldClockMarquee,
  JobCardsMarquee,
  CafeMenuMarquee,
  DonationTickerMarquee,
  WordOfDayMarquee,
  ArrivalsBoardMarquee,
  MandiPricesMarquee,
  DistrictAlertsMarquee,
  LostFoundMarquee,
  FuelPriceMarquee,
  PanchangMarquee,
  TempleDarshanMarquee,
} from "../src";

beforeAll(() => {
  class RO {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  (globalThis as unknown as { ResizeObserver: typeof RO }).ResizeObserver = RO;
  class IO {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  (globalThis as unknown as { IntersectionObserver: typeof IO }).IntersectionObserver = IO;
});
afterEach(cleanup);

const cases: [string, React.ReactElement, string][] = [
  ["LogoFlipWall", <LogoFlipWall key="a" aria-label="T" brands={["Acme", "Globex"]} />, "Acme"],
  ["DiagonalImageMarquee", <DiagonalImageMarquee key="a" aria-label="T" images={[<i key="1">frame-one</i>, <i key="2">frame-two</i>]} />, "frame-one"],
  ["StatTickerMarquee", <StatTickerMarquee key="a" aria-label="T" stats={[{ value: 5, label: "Users" }]} />, "Users"],
  ["TestimonialCardsMarquee", <TestimonialCardsMarquee key="a" aria-label="T" reviews={[{ text: "Great", name: "Asha", stars: 5 }]} />, "Asha"],
  ["ScoreTickerMarquee", <ScoreTickerMarquee key="a" aria-label="T" matches={[{ league: "IPL", home: "CSK", away: "MI", homeScore: 1, awayScore: 2, status: "FT" }]} />, "CSK"],
  ["ShortcutsMarquee", <ShortcutsMarquee key="a" aria-label="T" shortcuts={[{ keys: ["Cmd", "K"], action: "Search" }]} />, "Search"],
  ["WorldClockMarquee", <WorldClockMarquee key="a" aria-label="T" cities={[{ city: "Tokyo", tz: "Asia/Tokyo" }]} />, "Tokyo"],
  ["JobCardsMarquee", <JobCardsMarquee key="a" aria-label="T" roles={[{ role: "Engineer", company: "Acme", location: "Remote", fresh: true }]} />, "Engineer"],
  ["CafeMenuMarquee", <CafeMenuMarquee key="a" aria-label="T" items={[{ name: "Coffee", price: "40" }]} />, "Coffee"],
  ["DonationTickerMarquee", <DonationTickerMarquee key="a" aria-label="T" donors={[{ name: "Sita", amount: "500" }]} />, "Sita"],
  ["WordOfDayMarquee", <WordOfDayMarquee key="a" aria-label="T" words={[{ word: "Lucid", gloss: "Clear" }]} />, "Lucid"],
  ["ArrivalsBoardMarquee", <ArrivalsBoardMarquee key="a" aria-label="T" arrivals={[{ no: "123", from: "Delhi", time: "06:40", status: "On time" }]} />, "Delhi"],
  ["MandiPricesMarquee", <MandiPricesMarquee key="a" aria-label="T" items={[{ crop: "Chilli", market: "Guntur", price: "100" }]} />, "Chilli"],
  ["DistrictAlertsMarquee", <DistrictAlertsMarquee key="a" aria-label="T" alerts={[{ district: "Krishna", level: "Heavy rain" }]} />, "Krishna"],
  ["LostFoundMarquee", <LostFoundMarquee key="a" aria-label="T" items={[{ kind: "Lost", item: "Wallet" }]} />, "Wallet"],
  ["FuelPriceMarquee", <FuelPriceMarquee key="a" aria-label="T" cities={[{ city: "Hyderabad", petrol: "1", diesel: "2", move: "unchanged" }]} />, "Hyderabad"],
  ["PanchangMarquee", <PanchangMarquee key="a" aria-label="T" entries={[{ day: "Mon", tithi: "Dashami", star: "Rohini", rahu: "7:30" }]} />, "Dashami"],
  ["TempleDarshanMarquee", <TempleDarshanMarquee key="a" aria-label="T" temples={[{ name: "Tirumala", opens: "3", closes: "23" }]} />, "Tirumala"],
];

describe("marquee family", () => {
  it.each(cases)("%s renders a named region with its content", (_n, el, text) => {
    render(el);
    expect(screen.getByRole("region", { name: "T" })).toBeTruthy();
    expect(screen.getAllByText(text).length).toBeGreaterThan(0);
  });

  it("merges className last and forwards ref", () => {
    const ref = React.createRef<HTMLElement>();
    render(<CafeMenuMarquee ref={ref} aria-label="T" className="custom-x" items={[{ name: "Tea", price: "10" }]} />);
    expect(ref.current?.className).toContain("custom-x");
  });

  it("LogoFlipWall flips on interval", () => {
    vi.useFakeTimers();
    const { container } = render(<LogoFlipWall aria-label="T" brands={["A1", "B2", "C3", "D4", "E5"]} interval={100} />);
    const before = container.innerHTML;
    act(() => {
      vi.advanceTimersByTime(450);
    });
    const after = container.innerHTML;
    vi.useRealTimers();
    expect(after).not.toBe(before);
  });

  it("AnnouncementRotator steps next/previous and fires onIndexChange", () => {
    const onIndexChange = vi.fn();
    render(<AnnouncementRotator aria-label="T" items={["one", "two", "three"]} onIndexChange={onIndexChange} interval={100000} />);
    fireEvent.click(screen.getByRole("button", { name: "Next announcement" }));
    expect(onIndexChange).toHaveBeenLastCalledWith(1);
    fireEvent.click(screen.getByRole("button", { name: "Previous announcement" }));
    expect(onIndexChange).toHaveBeenLastCalledWith(0);
    fireEvent.click(screen.getByRole("button", { name: "Previous announcement" }));
    expect(onIndexChange).toHaveBeenLastCalledWith(2);
  });

  it("AnnouncementRotator is controlled when index is given", () => {
    render(<AnnouncementRotator aria-label="T" items={["one", "two"]} index={1} interval={100000} />);
    expect(screen.getByText("two")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Next announcement" }));
    expect(screen.getByText("two")).toBeTruthy();
  });

  it("AnnouncementRotator dismiss hides it and calls onDismiss", () => {
    const onDismiss = vi.fn();
    render(<AnnouncementRotator aria-label="T" items={["one"]} onDismiss={onDismiss} />);
    fireEvent.click(screen.getByRole("button", { name: "Dismiss announcements" }));
    expect(onDismiss).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole("region", { name: "T" })).toBeNull();
  });

  it("WorldClockMarquee shows an HH:MM time", () => {
    render(<WorldClockMarquee aria-label="T" cities={[{ city: "Tokyo", tz: "Asia/Tokyo" }]} />);
    expect(screen.getAllByText(/\d{2}:\d{2}/).length).toBeGreaterThan(0);
  });

  it("ArrivalsBoardMarquee shows late status text", () => {
    render(<ArrivalsBoardMarquee aria-label="T" arrivals={[{ no: "9", from: "Pune", time: "1", status: "12m late" }]} />);
    expect(screen.getAllByText("12m late").length).toBeGreaterThan(0);
  });
});
