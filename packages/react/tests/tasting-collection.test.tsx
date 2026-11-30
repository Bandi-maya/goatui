import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { TastingNoteCard, FlavorTagChips, BottleBagInventoryRow, BrewStepRow, GrindSizeSelector, RoastFreshnessChip, PairingSuggestionRow, CellarShelfTile, TastingFlightRow, PricePerCupTile, TastingSessionTimer, FavoritesCollectionHeader } from "../src";

describe("TastingNoteCard", () => {
  it("shows the rating wheel as text, notes and flavors", () => {
    render(<TastingNoteCard name="Rioja Reserva" subtitle="2019" rating={8.5} date="Nov 3" notes="Dark cherry" flavors={["Cherry", "Oak"]} />);
    expect(screen.getByRole("img", { name: "Rating 8.5 of 10" })).toBeInTheDocument();
    expect(screen.getByText("Cherry")).toBeInTheDocument();
    expect(screen.getByText(/8.5 of 10 · Nov 3/)).toBeInTheDocument();
  });
});

describe("FlavorTagChips", () => {
  const tags = [{ id: "a", label: "Cherry" }, { id: "b", label: "Oak" }, { id: "c", label: "Plum" }];
  it("toggles and respects the max", () => {
    const f = vi.fn();
    const { rerender } = render(<FlavorTagChips tags={tags} value={["a"]} onValueChange={f} maxSelected={1} />);
    expect(screen.getByRole("button", { name: /Cherry/ })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: "Oak" })).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: /Cherry/ }));
    expect(f).toHaveBeenCalledWith([]);
    rerender(<FlavorTagChips tags={tags} />);
    expect(screen.queryAllByRole("button")).toHaveLength(0);
  });
});

describe("BottleBagInventoryRow", () => {
  it("steps quantity and flags low stock", () => {
    const f = vi.fn();
    render(<BottleBagInventoryRow name="Ethiopia Guji" kind="bag" quantity={1} onQuantityChange={f} />);
    expect(screen.getByText("Low stock")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Add one bag" }));
    expect(f).toHaveBeenCalledWith(2);
    fireEvent.click(screen.getByRole("button", { name: "Remove one bag" }));
    expect(f).toHaveBeenCalledWith(0);
  });
  it("says out of stock and blocks going below zero", () => {
    render(<BottleBagInventoryRow name="Barolo" quantity={0} onQuantityChange={() => {}} />);
    expect(screen.getByText("Out of stock")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Remove one bottle" })).toBeDisabled();
  });
});

describe("BrewStepRow", () => {
  it("shows ratio, time and a done checkbox", () => {
    const f = vi.fn();
    render(<BrewStepRow step={1} heading="Bloom" ratio="1:16" amount="50 g water" seconds={45} onDoneChange={f} />);
    expect(screen.getByText("1:16")).toBeInTheDocument();
    expect(screen.getByText("0:45")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("checkbox", { name: "Step 1 done" }));
    expect(f).toHaveBeenCalledWith(true);
  });
});

describe("GrindSizeSelector", () => {
  it("selects by click and arrow keys", () => {
    const f = vi.fn();
    render(<GrindSizeSelector value="medium" onValueChange={f} />);
    expect(screen.getByRole("radio", { name: "Medium" })).toHaveAttribute("aria-checked", "true");
    expect(screen.getByText("Pour over", { exact: false })).toBeInTheDocument();
    fireEvent.keyDown(screen.getByRole("radio", { name: "Medium" }), { key: "ArrowRight" });
    expect(f).toHaveBeenCalledWith("coarse");
    fireEvent.click(screen.getByRole("radio", { name: "Fine" }));
    expect(f).toHaveBeenCalledWith("fine");
  });
});

describe("RoastFreshnessChip", () => {
  it.each([["2026-11-28", "Resting"], ["2026-11-10", "Peak"], ["2026-10-25", "Fading"], ["2026-08-01", "Stale"]])("roasted %s is %s", (d, s) => {
    render(<RoastFreshnessChip roastDate={d} today="2026-11-30" />);
    expect(screen.getByText(new RegExp(s))).toBeInTheDocument();
  });
  it("says today for same day", () => {
    render(<RoastFreshnessChip roastDate="2026-11-30" today="2026-11-30" />);
    expect(screen.getByText(/Roasted today/)).toBeInTheDocument();
  });
});

describe("PairingSuggestionRow", () => {
  it("shows partner, match word and a try action", () => {
    const f = vi.fn();
    render(<PairingSuggestionRow item="Pinot Noir" partner="Mushroom risotto" reason="Earthy notes" match={90} onTry={f} />);
    expect(screen.getByText("Great match · 90%")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Try Pinot Noir with Mushroom risotto" }));
    expect(f).toHaveBeenCalled();
  });
});

describe("CellarShelfTile", () => {
  it("reports fill in text and opens", () => {
    const f = vi.fn();
    render(<CellarShelfTile shelf="Rack B" count={12} capacity={12} onOpen={f} />);
    expect(screen.getByText("12 of 12 · Full")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Rack B, 12 of 12 slots used" }));
    expect(f).toHaveBeenCalled();
  });
});

describe("TastingFlightRow", () => {
  it("marks the single highest sample in text", () => {
    const { rerender } = render(<TastingFlightRow attribute="Acidity" samples={[{ id: "a", name: "Guji", value: 4 }, { id: "b", name: "Huila", value: 3 }]} />);
    expect(screen.getByText(/Highest/)).toBeInTheDocument();
    expect(screen.getByRole("meter", { name: "Guji Acidity" })).toHaveAttribute("aria-valuenow", "4");
    rerender(<TastingFlightRow attribute="Acidity" samples={[{ id: "a", name: "Guji", value: 4 }, { id: "b", name: "Huila", value: 4 }]} />);
    expect(screen.queryByText(/Highest/)).toBeNull();
  });
});

describe("PricePerCupTile", () => {
  it("computes cost per cup and the café saving", () => {
    render(<PricePerCupTile price={18} bagGrams={360} gramsPerCup={18} cafePrice={4} />);
    expect(screen.getByText("$0.90")).toBeInTheDocument();
    expect(screen.getByText("20 cups from 360 g at 18 g")).toBeInTheDocument();
    expect(screen.getByText("$3.10 less than a café")).toBeInTheDocument();
  });
  it("shows a dash when there are no cups", () => {
    render(<PricePerCupTile price={18} bagGrams={10} />);
    expect(screen.getByText("-")).toBeInTheDocument();
  });
});

describe("TastingSessionTimer", () => {
  it("shows time, state and fires controls", () => {
    const t = vi.fn(); const r = vi.fn();
    const { rerender } = render(<TastingSessionTimer elapsed={0} target={180} running={false} onToggle={t} onReset={r} />);
    expect(screen.getByRole("timer")).toHaveTextContent("0:00");
    expect(screen.getByText("Ready")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Start" }));
    expect(t).toHaveBeenCalled();
    expect(screen.getByRole("button", { name: "Reset" })).toBeDisabled();
    rerender(<TastingSessionTimer elapsed={75} target={180} running onToggle={t} onReset={r} />);
    expect(screen.getByRole("timer")).toHaveTextContent("1:15");
    expect(screen.getByText("Running")).toBeInTheDocument();
    rerender(<TastingSessionTimer elapsed={180} target={180} running={false} onToggle={t} onReset={r} />);
    expect(screen.getByText("Time is up")).toBeInTheDocument();
  });
});

describe("FavoritesCollectionHeader", () => {
  it("shows name, singular or plural count and actions", () => {
    const s = vi.fn(); const e = vi.fn();
    const { rerender } = render(<FavoritesCollectionHeader name="Weeknight reds" count={1} noun="bottles" isPrivate onShare={s} onEdit={e} />);
    expect(screen.getByText("1 bottle · Private")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Share" }));
    fireEvent.click(screen.getByRole("button", { name: "Edit" }));
    expect(s).toHaveBeenCalled(); expect(e).toHaveBeenCalled();
    rerender(<FavoritesCollectionHeader name="Weeknight reds" count={8} noun="bottles" />);
    expect(screen.getByText("8 bottles")).toBeInTheDocument();
  });
});
