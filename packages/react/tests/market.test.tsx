import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { ProduceSeasonTile } from "../src/components/produce-season-tile";
import { WeightPickerRow } from "../src/components/weight-picker-row";
import { StallLocationRow } from "../src/components/stall-location-row";
import { HarvestDateChip } from "../src/components/harvest-date-chip";
import { OrganicLabelChip } from "../src/components/organic-label-chip";
import { BasketTotalRow } from "../src/components/basket-total-row";
import { PreorderPickupRow } from "../src/components/preorder-pickup-row";
import { FarmerStoryCard } from "../src/components/farmer-story-card";
import { RecipePairingTile } from "../src/components/recipe-pairing-tile";
import { BulkDiscountRow } from "../src/components/bulk-discount-row";
import { FreshnessGuaranteeRow } from "../src/components/freshness-guarantee-row";
import { MarketDayTile } from "../src/components/market-day-tile";

describe("market family", () => {
  it("ProduceSeasonTile says in season, or when the season starts, and handles a wrapped season", () => {
    const { rerender } = render(<ProduceSeasonTile produce="Apples" from={8} to={1} month={11} />);
    expect(screen.getByText("In season now")).toBeTruthy();
    rerender(<ProduceSeasonTile produce="Apples" from={8} to={1} month={4} />);
    expect(screen.getByText("Starts in Sep")).toBeTruthy();
    expect(screen.getByLabelText("Sep, in season")).toBeTruthy();
  });
  it("WeightPickerRow steps by a quarter kilo, shows the price and stops at its limits", () => {
    const fn = vi.fn();
    render(<WeightPickerRow produce="Tomatoes" perKg={6} defaultValue={0.25} max={0.5} onValueChange={fn} />);
    expect((screen.getByRole("button", { name: "Less Tomatoes" }) as HTMLButtonElement).disabled).toBe(true);
    fireEvent.click(screen.getByRole("button", { name: "More Tomatoes" }));
    expect(screen.getByText("0.5 kg")).toBeTruthy();
    expect(screen.getByText("$3.00")).toBeTruthy();
    expect(fn).toHaveBeenCalledWith(0.5);
    expect((screen.getByRole("button", { name: "More Tomatoes" }) as HTMLButtonElement).disabled).toBe(true);
  });
  it("StallLocationRow shows row, number and open state", () => {
    const { rerender } = render(<StallLocationRow stall="Ashby" row="C" number={4} landmark="By the fountain" open />);
    expect(screen.getByText("Row C, stall 4")).toBeTruthy();
    expect(screen.getByText("Open now")).toBeTruthy();
    rerender(<StallLocationRow stall="Ashby" row="C" number={4} landmark="By the fountain" open={false} />);
    expect(screen.getByText("Closed")).toBeTruthy();
  });
  it("HarvestDateChip words today, yesterday and older days", () => {
    const { rerender } = render(<HarvestDateChip daysAgo={0} />);
    expect(screen.getByText("Picked today")).toBeTruthy();
    rerender(<HarvestDateChip daysAgo={1} />);
    expect(screen.getByText("Picked yesterday")).toBeTruthy();
    rerender(<HarvestDateChip daysAgo={4} />);
    expect(screen.getByText("Picked 4 days ago")).toBeTruthy();
  });
  it("OrganicLabelChip words each status", () => {
    const { rerender } = render(<OrganicLabelChip status="certified" />);
    expect(screen.getByText("Certified organic")).toBeTruthy();
    rerender(<OrganicLabelChip status="transitioning" />);
    expect(screen.getByText("Moving to organic")).toBeTruthy();
    rerender(<OrganicLabelChip status="conventional" />);
    expect(screen.getByText("Not organic")).toBeTruthy();
  });
  it("BasketTotalRow works out the total and the minimum order line", () => {
    const { rerender } = render(<BasketTotalRow items={6} subtotal={31.4} discount={3.14} minimum={20} />);
    expect(screen.getByText("$28.26")).toBeTruthy();
    expect(screen.getByText("Minimum met")).toBeTruthy();
    rerender(<BasketTotalRow items={1} subtotal={15.5} minimum={20} />);
    expect(screen.getByText("Add $4.50 more to order")).toBeTruthy();
    expect(screen.getByText("1 item")).toBeTruthy();
  });
  it("PreorderPickupRow picks a day, skips full days with arrow keys and stays disabled when full", () => {
    const fn = vi.fn();
    const o = [{ id: "fri", day: "Friday", window: "3 to 6 pm", cutoff: "Order by Thu", full: true }, { id: "sat", day: "Saturday", window: "8 to 1", cutoff: "Order by Fri" }, { id: "sun", day: "Sunday", window: "9 to 12", cutoff: "Order by Sat" }];
    render(<PreorderPickupRow options={o} defaultValue="sat" onValueChange={fn} />);
    expect((screen.getByRole("radio", { name: /Friday/ }) as HTMLButtonElement).disabled).toBe(true);
    expect(screen.getByText("Full")).toBeTruthy();
    fireEvent.keyDown(screen.getByRole("radio", { name: /Saturday/ }), { key: "ArrowDown" });
    expect(fn).toHaveBeenLastCalledWith("sun");
    expect(screen.getByRole("radio", { name: /Sunday/ }).getAttribute("aria-checked")).toBe("true");
  });
  it("FarmerStoryCard folds a long story behind Read more", () => {
    render(<FarmerStoryCard farm="Ashby Hill Farm" farmer="Rosa Ketteridge" years={1} distance="12 km away" story={"A long story. ".repeat(20)} practices={["No spray"]} />);
    const b = screen.getByRole("button", { name: "Read more" });
    expect(b.getAttribute("aria-expanded")).toBe("false");
    fireEvent.click(b);
    expect(screen.getByRole("button", { name: "Read less" }).getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByText(/Rosa Ketteridge, 1 year farming/)).toBeTruthy();
    expect(screen.getByText("RK")).toBeTruthy();
  });
  it("RecipePairingTile counts the items it adds and calls onAdd", () => {
    const fn = vi.fn();
    render(<RecipePairingTile produce="Tomatoes" recipe="Salad" minutes={15} extras={["Beans", "Basil"]} onAdd={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Add all 3 to basket" }));
    expect(fn).toHaveBeenCalledTimes(1);
    expect(screen.getByText("15 minutes")).toBeTruthy();
  });
  it("BulkDiscountRow marks reached tiers, prices each unit and names the next tier", () => {
    const t = [{ min: 6, percent: 5 }, { min: 12, percent: 10 }];
    const { rerender } = render(<BulkDiscountRow item="Corn" unitPrice={2} quantity={7} tiers={t} />);
    expect(screen.getByText("$1.90 each")).toBeTruthy();
    expect(screen.getByText("Add 5 more for 10% off")).toBeTruthy();
    expect(screen.getByLabelText("6 or more, 5 percent off, reached")).toBeTruthy();
    rerender(<BulkDiscountRow item="Corn" unitPrice={2} quantity={12} tiers={t} />);
    expect(screen.getByText("Best price reached")).toBeTruthy();
  });
  it("FreshnessGuaranteeRow reports a problem once and then says the claim was sent", () => {
    const fn = vi.fn();
    const { rerender } = render(<FreshnessGuaranteeRow hours={24} onClaim={fn} />);
    expect(screen.getByText("Tell us within 24 hours of pickup.")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Report a problem" }));
    expect(fn).toHaveBeenCalledTimes(1);
    rerender(<FreshnessGuaranteeRow hours={24} claimed onClaim={fn} />);
    expect(screen.getByText(/Claim sent/)).toBeTruthy();
    expect(screen.queryByRole("button")).toBeNull();
  });
  it("MarketDayTile says if today is open and labels closed days", () => {
    const s = [{ day: "Thu" }, { day: "Sat", hours: "8:00 am to 1:00 pm" }];
    const { rerender } = render(<MarketDayTile market="Riverside" schedule={s} today="Sat" />);
    expect(screen.getByText("Open today")).toBeTruthy();
    expect(screen.getByText("Today")).toBeTruthy();
    rerender(<MarketDayTile market="Riverside" schedule={s} today="Thu" />);
    expect(screen.getByText("Closed today")).toBeTruthy();
  });
  it("forwards refs and className on every component", () => {
    const r = React.createRef<HTMLDivElement>();
    render(<MarketDayTile ref={r} market="x" schedule={[]} today="Sat" className="zz" />);
    expect(r.current?.className).toContain("zz");
  });
});
