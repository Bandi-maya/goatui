import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { RangeBayRow } from "../src/components/range-bay-row";
import { RangeBucketRow } from "../src/components/range-bucket-row";
import { RangeHireRow } from "../src/components/range-hire-row";
import { RangeLessonRow } from "../src/components/range-lesson-row";
import { RangeLightRow } from "../src/components/range-light-row";
import { RangeSwingRow } from "../src/components/range-swing-row";
import { RangeMatRow } from "../src/components/range-mat-row";
import { RangeWindRow } from "../src/components/range-wind-row";
import { RangeCoachRow } from "../src/components/range-coach-row";
import { RangeTierRow } from "../src/components/range-tier-row";
import { RangeTimeRow } from "../src/components/range-time-row";
import { RangeCloseRow } from "../src/components/range-close-row";

describe("driving range family", () => {
  it("RangeBayRow picks a free bay and disables taken ones", () => {
    const fn = vi.fn();
    render(<RangeBayRow onSelectedChange={fn} bays={[{ id: "a", number: "5", state: "taken" }, { id: "b", number: "6", state: "free" }]} />);
    expect(screen.getByRole("status").textContent).toBe("Pick a bay");
    expect((screen.getAllByRole("radio")[0] as HTMLButtonElement).disabled).toBe(true);
    fireEvent.click(screen.getAllByRole("radio")[1]);
    expect(fn).toHaveBeenCalledWith("b");
    expect(screen.getByRole("status").textContent).toBe("Bay 6");
  });
  it("RangeBucketRow writes the order and stops at the limit", () => {
    render(<RangeBucketRow defaultSelected="m" defaultCount={2} maxBuckets={3} buckets={[{ id: "s", name: "Small", balls: 30, price: 5 }, { id: "m", name: "Medium", balls: 50, price: 7 }]} />);
    expect(screen.getByRole("status").textContent).toBe("2 x Medium, 100 balls, $14.00");
    fireEvent.click(screen.getByRole("button", { name: "More buckets" }));
    expect(screen.getByRole("status").textContent).toBe("3 x Medium, 150 balls, $21.00");
    expect((screen.getByRole("button", { name: "More buckets" }) as HTMLButtonElement).disabled).toBe(true);
  });
  it("RangeHireRow totals clubs and follows the hand", () => {
    render(<RangeHireRow hands={["Right", "Left"]} defaultHired={["a", "b"]} clubs={[{ id: "a", name: "Driver", fee: 4 }, { id: "b", name: "7 iron", fee: 3 }, { id: "c", name: "Bag", fee: 0 }]} />);
    expect(screen.getByRole("status").textContent).toBe("2 clubs, right handed, $7.00");
    fireEvent.click(screen.getByRole("radio", { name: /Left handed/ }));
    fireEvent.click(screen.getByRole("button", { name: /Bag/ }));
    expect(screen.getByRole("status").textContent).toBe("3 clubs, left handed, $7.00");
  });
  it("RangeLessonRow disables a full slot and picks an open one", () => {
    render(<RangeLessonRow slots={[{ id: "a", time: "09:30", coach: "Sam", minutes: 30, left: 0, price: 35 }, { id: "b", time: "10:30", coach: "Ana", minutes: 30, left: 1, price: 35 }]} />);
    expect(screen.getByText("Full")).toBeTruthy();
    expect(screen.getByText("Only 1 place left")).toBeTruthy();
    fireEvent.click(screen.getAllByRole("radio")[1]);
    expect(screen.getByRole("status").textContent).toBe("10:30 with Ana, 30 min");
  });
  it("RangeLightRow words the lights on and off", () => {
    const w = [{ id: "a", label: "Evening", from: "17:30", to: "22:00" }];
    const { rerender } = render(<RangeLightRow windows={w} lightsOn nextChange="22:00" />);
    expect(screen.getByRole("status").textContent).toBe("Lights on until 22:00");
    rerender(<RangeLightRow windows={w} lightsOn={false} nextChange="17:30" />);
    expect(screen.getByRole("status").textContent).toBe("Lights off, on from 17:30");
  });
  it("RangeSwingRow totals the swings", () => {
    render(<RangeSwingRow minutes={35} clubs={[{ id: "a", club: "Driver", swings: 10 }, { id: "b", club: "7 iron", swings: 22 }]} />);
    expect(screen.getByRole("status").textContent).toBe("32 swings in 35 min");
  });
  it("RangeMatRow disables a full surface", () => {
    const fn = vi.fn();
    render(<RangeMatRow onSelectedChange={fn} options={[{ id: "mat", left: 0 }, { id: "grass", left: 3 }]} />);
    expect((screen.getAllByRole("radio")[0] as HTMLButtonElement).disabled).toBe(true);
    fireEvent.click(screen.getAllByRole("radio")[1]);
    expect(fn).toHaveBeenCalledWith("grass");
    expect(screen.getByRole("status").textContent).toBe("Grass");
  });
  it("RangeWindRow names the direction the wind comes from", () => {
    render(<RangeWindRow speed={14} fromDegrees={270} gust={22} readAt="10:15" />);
    expect(screen.getByRole("status").textContent).toBe("Wind 14 km/h from the west, read at 10:15");
    expect(screen.getByText("From the west, gusts 22 km/h")).toBeTruthy();
  });
  it("RangeCoachRow shows earlier notes on request", () => {
    render(<RangeCoachRow notes={[{ id: "a", date: "12 Oct", coach: "Ana", text: "Newest" }, { id: "b", date: "1 Oct", coach: "Sam", text: "Older" }]} />);
    expect(screen.queryByText("Older")).toBeNull();
    const b = screen.getByRole("button", { name: "Show 1 earlier note" });
    expect(b.getAttribute("aria-expanded")).toBe("false");
    fireEvent.click(b);
    expect(screen.getByText("Older")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Hide earlier notes" }).getAttribute("aria-expanded")).toBe("true");
  });
  it("RangeTierRow marks the current tier", () => {
    render(<RangeTierRow currentId="s" tiers={[{ id: "s", name: "Silver", monthly: 29, buckets: 5 }, { id: "g", name: "Gold", monthly: 45, buckets: 10 }]} />);
    expect(screen.getByRole("status").textContent).toBe("Silver, $29.00 a month, your current tier");
    fireEvent.click(screen.getAllByRole("radio")[1]);
    expect(screen.getByRole("status").textContent).toBe("Gold, $45.00 a month, not your current tier");
  });
  it("RangeTimeRow words the time left", () => {
    const { rerender } = render(<RangeTimeRow bay="Bay 7" minutesLeft={42} sessionMinutes={60} />);
    expect(screen.getByRole("status").textContent).toBe("42 min left");
    rerender(<RangeTimeRow bay="Bay 7" minutesLeft={8} sessionMinutes={60} />);
    expect(screen.getByRole("status").textContent).toBe("Last 8 min");
    rerender(<RangeTimeRow bay="Bay 7" minutesLeft={0} sessionMinutes={60} />);
    expect(screen.getByRole("status").textContent).toBe("Time is up");
  });
  it("RangeCloseRow switches the alert and reads the lead time", () => {
    const fn = vi.fn();
    render(<RangeCloseRow closesAt="22:00" minutesToClose={135} leads={[10, 15]} onAlertOnChange={fn} />);
    expect(screen.getByText("Closes in 2 h 15 min")).toBeTruthy();
    expect(screen.getByRole("status").textContent).toBe("Alert is off");
    fireEvent.click(screen.getByRole("switch", { name: "Closing alert" }));
    expect(fn).toHaveBeenCalledWith(true);
    expect(screen.getByRole("status").textContent).toBe("Alert 10 min before closing");
    fireEvent.click(screen.getByRole("radio", { name: "15 min" }));
    expect(screen.getByRole("status").textContent).toBe("Alert 15 min before closing");
  });
});
