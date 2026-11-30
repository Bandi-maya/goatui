import * as React from "react";
import { describe, expect, it, vi, afterEach } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import { MenuDayCard } from "../src/components/menu-day-card";
import { MacroSplitStrip } from "../src/components/macro-split-strip";
import { RecipeStepRow } from "../src/components/recipe-step-row";
import { IngredientPantryRow } from "../src/components/ingredient-pantry-row";
import { CaffeineLogRow } from "../src/components/caffeine-log-row";
import { CalorieBudgetBar } from "../src/components/calorie-budget-bar";
import { AisleGroupHeader } from "../src/components/aisle-group-header";
import { RecipeMetaChips } from "../src/components/recipe-meta-chips";
import { BatchPrepCard } from "../src/components/batch-prep-card";
import { NutrientGapRow } from "../src/components/nutrient-gap-row";
import { FastingWindowTimer } from "../src/components/fasting-window-timer";
import { HandPortionPicker } from "../src/components/hand-portion-picker";

afterEach(() => { vi.useRealTimers(); });

describe("nutrition family", () => {
  it("MenuDayCard totals kcal, says Eaten or Planned and handles empty slots", () => {
    const pick = vi.fn();
    render(<MenuDayCard day="Monday" today onMealSelect={pick} meals={[{ id: "b", slot: "Breakfast", name: "Oats", kcal: 350, eaten: true }, { id: "l", slot: "Lunch", name: "Lentil soup", kcal: 450 }, { id: "d", slot: "Dinner" }]} />);
    expect(screen.getByText("800 kcal", { exact: false })).toBeTruthy();
    expect(screen.getByText("1 of 2 eaten", { exact: false })).toBeTruthy();
    expect(screen.getByText("Eaten")).toBeTruthy();
    expect(screen.getByText("Planned")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Add meal for Dinner" }));
    expect(pick).toHaveBeenCalledWith("d");
    expect(screen.getByText("Today")).toBeTruthy();
  });
  it("MacroSplitStrip works out percents from calories and the biggest gap", () => {
    render(<MacroSplitStrip protein={150} carbs={200} fat={67} target={{ protein: 30, carbs: 40, fat: 30 }} />);
    expect(screen.getByRole("img").getAttribute("aria-label")).toContain("Protein 150 grams, 30 percent");
    expect(screen.getByText(/Close to your target split|points (over|under) target/)).toBeTruthy();
  });
  it("RecipeStepRow runs a timer to the end and checks off", () => {
    vi.useFakeTimers();
    const end = vi.fn(), chg = vi.fn();
    render(<ul><RecipeStepRow step={2} text="Simmer the sauce" seconds={3} onTimerEnd={end} onDoneChange={chg} /></ul>);
    expect(screen.getByRole("timer").textContent).toBe("0:03");
    fireEvent.click(screen.getByRole("button", { name: "Start" }));
    act(() => { vi.advanceTimersByTime(1000); });
    expect(screen.getByRole("timer").textContent).toBe("0:02");
    fireEvent.click(screen.getByRole("button", { name: "Pause" }));
    expect(screen.getByRole("button", { name: "Resume" })).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Resume" }));
    act(() => { vi.advanceTimersByTime(2000); });
    expect(screen.getByRole("timer").textContent).toBe("Time is up");
    expect(end).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByLabelText("Step 2 done"));
    expect(chg).toHaveBeenCalledWith(true);
  });
  it("IngredientPantryRow shows the pantry badge and checks", () => {
    const fn = vi.fn();
    const { rerender } = render(<IngredientPantryRow name="Rice" amount="200 g" inPantry onCheckedChange={fn} />);
    expect(screen.getByText("In pantry")).toBeTruthy();
    fireEvent.click(screen.getByRole("checkbox"));
    expect(fn).toHaveBeenCalledWith(true);
    rerender(<IngredientPantryRow name="Rice" amount="200 g" />);
    expect(screen.getByText("Need to buy")).toBeTruthy();
  });
  it("CaffeineLogRow totals mg, flags late drinks and removes", () => {
    const rm = vi.fn();
    render(<CaffeineLogRow onRemove={rm} drinks={[{ id: "a", label: "Coffee", mg: 95, time: "08:30" }, { id: "b", label: "Tea", mg: 40, time: "15:10" }]} />);
    expect(screen.getByText("135 mg")).toBeTruthy();
    expect(screen.getByText(/265 mg left/)).toBeTruthy();
    expect(screen.getByText("After cutoff")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Remove Tea at 15:10" }));
    expect(rm).toHaveBeenCalledWith("b");
  });
  it("CalorieBudgetBar says left or over and adds burned calories", () => {
    const { rerender } = render(<CalorieBudgetBar budget={2000} eaten={1500} />);
    expect(screen.getByText("500")).toBeTruthy();
    expect(screen.getByText(/kcal left/)).toBeTruthy();
    rerender(<CalorieBudgetBar budget={2000} eaten={2300} burned={200} />);
    expect(screen.getByText(/kcal over/)).toBeTruthy();
    expect(screen.getByRole("progressbar").getAttribute("aria-valuetext")).toBe("2300 of 2200 kcal");
  });
  it("AisleGroupHeader folds and counts the basket", () => {
    const fn = vi.fn();
    const { rerender } = render(<AisleGroupHeader name="Produce" aisle="Aisle 2" items={5} inBasket={2} onExpandedChange={fn} />);
    expect(screen.getByText("2 of 5")).toBeTruthy();
    const b = screen.getByRole("button");
    expect(b.getAttribute("aria-expanded")).toBe("true");
    fireEvent.click(b);
    expect(fn).toHaveBeenCalledWith(false);
    expect(b.getAttribute("aria-expanded")).toBe("false");
    rerender(<AisleGroupHeader name="Produce" items={5} inBasket={5} />);
    expect(screen.getByText("All in basket")).toBeTruthy();
  });
  it("RecipeMetaChips writes rating, time and difficulty", () => {
    render(<RecipeMetaChips rating={4.5} ratings={128} minutes={75} difficulty="Medium" servings={4} />);
    expect(screen.getByLabelText("Rated 4.5 out of 5, 128 ratings")).toBeTruthy();
    expect(screen.getByText("1 h 15 min")).toBeTruthy();
    expect(screen.getByText("Medium")).toBeTruthy();
    expect(screen.getAllByRole("listitem").length).toBe(4);
  });
  it("BatchPrepCard shows portions left, warns and eats one", () => {
    const eat = vi.fn();
    const { rerender } = render(<BatchPrepCard dish="Chili" portions={6} left={4} storage="Fridge" daysLeft={3} onEat={eat} />);
    expect(screen.getByText(/Keeps 3 more days/)).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Eat one" }));
    expect(eat).toHaveBeenCalled();
    rerender(<BatchPrepCard dish="Chili" portions={6} left={2} storage="Fridge" daysLeft={0} onEat={eat} />);
    expect(screen.getByText("Eat today.")).toBeTruthy();
    rerender(<BatchPrepCard dish="Chili" portions={6} left={0} storage="Fridge" daysLeft={2} onEat={eat} />);
    expect((screen.getByRole("button", { name: "Eat one" }) as HTMLButtonElement).disabled).toBe(true);
  });
  it("NutrientGapRow says Met or how short and suggests foods", () => {
    const { rerender } = render(<NutrientGapRow nutrient="Fibre" intake={18} target={30} suggestions={["lentils", "oats"]} />);
    expect(screen.getByText("12 g short")).toBeTruthy();
    expect(screen.getByText("lentils, oats", { exact: false })).toBeTruthy();
    rerender(<NutrientGapRow nutrient="Fibre" intake={31} target={30} />);
    expect(screen.getByText("Met")).toBeTruthy();
  });
  it("FastingWindowTimer shows stage, time left and toggles", () => {
    const fn = vi.fn();
    const { rerender } = render(<FastingWindowTimer fasting={false} elapsedMinutes={0} onToggle={fn} note="Window closes 20:00" />);
    expect(screen.getByText("Eating window")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Start fast" }));
    expect(fn).toHaveBeenCalled();
    rerender(<FastingWindowTimer fasting elapsedMinutes={13 * 60} onToggle={fn} />);
    expect(screen.getByText("Final stretch")).toBeTruthy();
    expect(screen.getByText("3 h 00 min to go")).toBeTruthy();
    rerender(<FastingWindowTimer fasting elapsedMinutes={17 * 60} />);
    expect(screen.getByText("Goal reached")).toBeTruthy();
    expect(screen.getByText("You can eat now")).toBeTruthy();
  });
  it("HandPortionPicker picks a size and explains it", () => {
    const fn = vi.fn();
    render(<HandPortionPicker onValueChange={fn} />);
    fireEvent.click(screen.getByLabelText(/^Palm,/));
    expect(fn).toHaveBeenCalledWith("palm");
    expect(screen.getByText("About 100 g. Meat, fish, tofu.", { selector: "p" })).toBeTruthy();
  });
});
