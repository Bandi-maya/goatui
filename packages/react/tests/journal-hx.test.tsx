import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { BrewRecipeParamRow, PurchaseHistoryRow, AromaIntensitySliderRow, FavoriteToggleTile, WishlistBottleRow, CellarLocationChip, BrewRatioStepper, DrinkingWindowBar, RoastLevelScale, VintageCompareRow, RecipeYieldScaler, TasteProfileGauge } from "../src";

describe("BrewRecipeParamRow", () => {
  it("renders values and edits", () => {
    const f = vi.fn();
    render(<BrewRecipeParamRow params={[{ id: "d", name: "Dose", value: "18", unit: "g" }, { id: "t", name: "Temp", value: "94", unit: "C" }]} onEdit={f} />);
    fireEvent.click(screen.getByRole("button", { name: "Edit Dose, 18 g" }));
    expect(f).toHaveBeenCalledWith("d");
  });
  it("is static without onEdit", () => {
    render(<BrewRecipeParamRow params={[{ id: "d", name: "Dose", value: "18" }]} />);
    expect(screen.queryByRole("button")).toBeNull();
  });
});
describe("PurchaseHistoryRow", () => {
  it("shows price and rebuys", () => {
    const f = vi.fn();
    render(<PurchaseHistoryRow name="Ethiopia Guji" shop="Corner Roasters" date="Mar 3" price="$18.00" quantity={2} onRebuy={f} />);
    expect(screen.getByText("$18.00")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Buy Ethiopia Guji again" }));
    expect(f).toHaveBeenCalled();
  });
});
describe("AromaIntensitySliderRow", () => {
  it("changes and words the level", () => {
    const f = vi.fn();
    render(<AromaIntensitySliderRow aroma="Citrus" value={3} onValueChange={f} />);
    expect(screen.getByText("Medium")).toBeInTheDocument();
    fireEvent.change(screen.getByRole("slider", { name: "Citrus intensity" }), { target: { value: "5" } });
    expect(f).toHaveBeenCalledWith(5);
  });
});
describe("FavoriteToggleTile", () => {
  it("toggles and says the state", () => {
    const f = vi.fn();
    const { rerender } = render(<FavoriteToggleTile name="Barolo" favorite={false} onFavoriteChange={f} />);
    expect(screen.getByText("Not a favorite")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button"));
    expect(f).toHaveBeenCalledWith(true);
    rerender(<FavoriteToggleTile name="Barolo" favorite onFavoriteChange={f} />);
    expect(screen.getByRole("button")).toHaveAttribute("aria-pressed", "true");
  });
});
describe("WishlistBottleRow", () => {
  it("moves and removes", () => {
    const m = vi.fn(); const r = vi.fn();
    render(<WishlistBottleRow name="Chablis 2020" maker="Domaine X" target="$40" onMove={m} onRemove={r} />);
    fireEvent.click(screen.getByRole("button", { name: "Move Chablis 2020 to cellar" }));
    fireEvent.click(screen.getByRole("button", { name: "Remove Chablis 2020" }));
    expect(m).toHaveBeenCalled(); expect(r).toHaveBeenCalled();
  });
});
describe("CellarLocationChip", () => {
  it("is a toggle with onSelect and a span otherwise", () => {
    const f = vi.fn();
    const { rerender } = render(<CellarLocationChip place="Rack B" slot="Shelf 3" selected onSelect={f} />);
    expect(screen.getByRole("button")).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(screen.getByRole("button"));
    expect(f).toHaveBeenCalled();
    rerender(<CellarLocationChip place="Rack B" />);
    expect(screen.queryByRole("button")).toBeNull();
  });
});
describe("BrewRatioStepper", () => {
  it("scales water and steps", () => {
    const f = vi.fn();
    render(<BrewRatioStepper dose={18} ratio={16} onDoseChange={f} />);
    expect(screen.getByText("288 g water", { exact: false })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "More coffee" }));
    expect(f).toHaveBeenCalledWith(19);
    fireEvent.click(screen.getByRole("button", { name: "Less coffee" }));
    expect(f).toHaveBeenCalledWith(17);
  });
  it("stops at 1 g", () => {
    render(<BrewRatioStepper dose={1} ratio={16} onDoseChange={() => {}} />);
    expect(screen.getByRole("button", { name: "Less coffee" })).toBeDisabled();
  });
});
describe("DrinkingWindowBar", () => {
  it("words the state", () => {
    const { rerender } = render(<DrinkingWindowBar from={2026} to={2035} now={2028} min={2020} max={2040} />);
    expect(screen.getByText("Drink now")).toBeInTheDocument();
    rerender(<DrinkingWindowBar from={2030} to={2035} now={2028} min={2020} max={2040} />);
    expect(screen.getByText("Opens 2030")).toBeInTheDocument();
    rerender(<DrinkingWindowBar from={2020} to={2024} now={2028} min={2020} max={2040} />);
    expect(screen.getByText("Past 2024")).toBeInTheDocument();
  });
});
describe("RoastLevelScale", () => {
  it("names the level and clamps", () => {
    const { rerender } = render(<RoastLevelScale level={2} />);
    expect(screen.getByRole("img", { name: "Roast: Medium light, 2 of 5" })).toBeInTheDocument();
    rerender(<RoastLevelScale level={9} />);
    expect(screen.getByRole("img", { name: "Roast: Dark, 5 of 5" })).toBeInTheDocument();
  });
});
describe("VintageCompareRow", () => {
  it("names the leader", () => {
    const { rerender } = render(<VintageCompareRow name="Rioja" a={{ year: "2018", score: 91 }} b={{ year: "2019", score: 94 }} />);
    expect(screen.getByText("2019 leads")).toBeInTheDocument();
    rerender(<VintageCompareRow name="Rioja" a={{ year: "2018", score: 90 }} b={{ year: "2019", score: 90 }} />);
    expect(screen.getByText("Tie")).toBeInTheDocument();
  });
});
describe("RecipeYieldScaler", () => {
  it("scales amounts", () => {
    const f = vi.fn();
    render(<RecipeYieldScaler servings={4} items={[{ id: "f", name: "Flour", amount: 62.5, unit: "g" }]} onServingsChange={f} />);
    expect(screen.getByText("250 g")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "More servings" }));
    expect(f).toHaveBeenCalledWith(5);
  });
});
describe("TasteProfileGauge", () => {
  it("writes each axis in words", () => {
    render(<TasteProfileGauge axes={[{ id: "a", name: "Acidity", value: 4 }, { id: "b", name: "Body", value: 7 }]} />);
    expect(screen.getByText("4 of 5")).toBeInTheDocument();
    expect(screen.getByText("5 of 5")).toBeInTheDocument();
  });
});
