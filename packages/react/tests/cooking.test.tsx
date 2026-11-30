import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import { MealGridCell } from "../src/components/meal-grid-cell";
import { CookTimerStack } from "../src/components/cook-timer-stack";
import { ScaledIngredientRow, formatAmount } from "../src/components/scaled-ingredient-row";
import { ShoppingRouteStrip } from "../src/components/shopping-route-strip";
import { ShelfLifeRow } from "../src/components/shelf-life-row";
import { ServingsSegments } from "../src/components/servings-segments";
import { CookModeStepCard } from "../src/components/cook-mode-step-card";
import { PerServingMiniBars } from "../src/components/per-serving-mini-bars";
import { TimeBreakdownBar } from "../src/components/time-breakdown-bar";
import { LeftoverRow } from "../src/components/leftover-row";
import { MealSwapRow } from "../src/components/meal-swap-row";
import { BasketEstimateTile } from "../src/components/basket-estimate-tile";

describe("cooking family", () => {
  it("MealGridCell counts planned slots and selects", () => {
    const onSelect = vi.fn();
    render(<MealGridCell day="Mon" date="2" meals={[{ slot: "B", name: "Oats" }, { slot: "L" }, { slot: "D", name: "Dal" }]} onSelect={onSelect} />);
    expect(screen.getByText("2 of 3 planned")).toBeTruthy();
    fireEvent.click(screen.getByRole("button"));
    expect(onSelect).toHaveBeenCalled();
  });
  it("CookTimerStack counts down, ends and resets", () => {
    vi.useFakeTimers();
    const end = vi.fn();
    render(<CookTimerStack timers={[{ id: "a", label: "Rice", seconds: 3 }]} onTimerEnd={end} />);
    expect(screen.getByText("0:03")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Start Rice" }));
    act(() => { vi.advanceTimersByTime(3200); });
    expect(screen.getByText("Done")).toBeTruthy();
    expect(end).toHaveBeenCalledWith("a");
    fireEvent.click(screen.getByRole("button", { name: "Reset Rice" }));
    expect(screen.getByText("0:03")).toBeTruthy();
    vi.useRealTimers();
  });
  it("ScaledIngredientRow scales amounts and ticks", () => {
    const on = vi.fn();
    render(<ul><ScaledIngredientRow name="Flour" amount={1.5} unit="cups" baseServings={2} servings={4} onCheckedChange={on} /></ul>);
    expect(screen.getByText(/^3/)).toBeTruthy();
    expect(screen.getByText(/was 1½ cups for 2/)).toBeTruthy();
    fireEvent.click(screen.getByRole("checkbox"));
    expect(on).toHaveBeenCalledWith(true);
    expect(formatAmount(0.25)).toBe("\u00BC");
    expect(formatAmount(2)).toBe("2");
  });
  it("ShoppingRouteStrip marks next and counts items left", () => {
    render(<ShoppingRouteStrip stops={[{ id: "a", aisle: "Produce", items: 4, done: true }, { id: "b", aisle: "Dairy", items: 2 }, { id: "c", aisle: "Bakery", items: 1 }]} />);
    expect(screen.getByText("Next, 2 items")).toBeTruthy();
    expect(screen.getByText("3 items left.")).toBeTruthy();
  });
  it("ShelfLifeRow words urgency and offers use first", () => {
    const use = vi.fn();
    const { rerender } = render(<ul><ShelfLifeRow item="Spinach" daysLeft={1} totalDays={5} onUseFirst={use} /></ul>);
    expect(screen.getByText("Use soon")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Use Spinach first" }));
    expect(use).toHaveBeenCalled();
    rerender(<ul><ShelfLifeRow item="Spinach" daysLeft={-1} totalDays={5} /></ul>);
    expect(screen.getByText("Past date")).toBeTruthy();
  });
  it("ServingsSegments chooses a number and notes scaling", () => {
    const on = vi.fn();
    render(<ServingsSegments original={4} defaultValue={4} onValueChange={on} />);
    expect(screen.getByText("Serves 4.")).toBeTruthy();
    fireEvent.click(screen.getByLabelText(/^6/));
    expect(on).toHaveBeenCalledWith(6);
    expect(screen.getByText(/Serves 6\. Amounts scaled from 4\./)).toBeTruthy();
  });
  it("CookModeStepCard steps, shows Finish at the end", () => {
    const fin = vi.fn();
    render(<CookModeStepCard steps={["Chop", "Fry"]} onFinish={fin} />);
    expect(screen.getByText("Step 1 of 2")).toBeTruthy();
    expect((screen.getByRole("button", { name: "Back" }) as HTMLButtonElement).disabled).toBe(true);
    fireEvent.click(screen.getByRole("button", { name: "Next" }));
    expect(screen.getByText("Fry")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Finish" }));
    expect(fin).toHaveBeenCalled();
  });
  it("PerServingMiniBars prints calories and nutrient values in text", () => {
    render(<PerServingMiniBars kcal={420} nutrients={[{ id: "p", label: "Protein", grams: 28, percent: 56 }]} />);
    expect(screen.getByText("420")).toBeTruthy();
    expect(screen.getByLabelText("Protein: 28 grams, 56 percent of daily target")).toBeTruthy();
  });
  it("TimeBreakdownBar totals the parts", () => {
    render(<TimeBreakdownBar prep={15} cook={45} rest={30} handsOn={20} />);
    expect(screen.getByText("1 h 30 min")).toBeTruthy();
    expect(screen.getByText("20 min of it is hands-on.")).toBeTruthy();
  });
  it("LeftoverRow gives a verdict and the matching buttons", () => {
    const bin = vi.fn();
    const { rerender } = render(<ul><LeftoverRow dish="Curry" portions={2} daysOld={1} onEat={() => {}} onFreeze={() => {}} onBin={bin} /></ul>);
    expect(screen.getByText(/Fine for 2 more days/)).toBeTruthy();
    expect(screen.queryByRole("button", { name: "Bin it" })).toBeNull();
    rerender(<ul><LeftoverRow dish="Curry" portions={2} daysOld={5} onEat={() => {}} onFreeze={() => {}} onBin={bin} /></ul>);
    fireEvent.click(screen.getByRole("button", { name: "Bin it" }));
    expect(bin).toHaveBeenCalled();
  });
  it("MealSwapRow records the choice", () => {
    const swap = vi.fn();
    render(<MealSwapRow slot="Thu dinner" current="Pasta" suggestion="Stir fry" reason="Uses the peppers." onSwap={swap} />);
    fireEvent.click(screen.getByRole("button", { name: "Swap" }));
    expect(swap).toHaveBeenCalled();
    expect(screen.getByText("Swapped")).toBeTruthy();
  });
  it("BasketEstimateTile totals, compares with budget and flags unpriced", () => {
    render(<BasketEstimateTile budget={100} unpriced={2} parts={[{ id: "a", label: "Produce", cost: 30 }, { id: "b", label: "Dairy", cost: 20.5 }]} />);
    expect(screen.getByText("$50.50")).toBeTruthy();
    expect(screen.getByText(/\$49.50 under budget/)).toBeTruthy();
    expect(screen.getByText(/2 items have no price yet/)).toBeTruthy();
  });
});
