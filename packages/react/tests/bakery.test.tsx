import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { CakeBuildRow } from "../src/components/cake-build-row";
import { FreshBatchTile } from "../src/components/fresh-batch-tile";
import { AllergenLabelChip } from "../src/components/allergen-label-chip";
import { BakeCountdownRow } from "../src/components/bake-countdown-row";
import { LoafSliceRow } from "../src/components/loaf-slice-row";
import { CakeMessageRow } from "../src/components/cake-message-row";
import { PickupSlotRow } from "../src/components/pickup-slot-row";
import { BoxBuilderRow } from "../src/components/box-builder-row";
import { SoldOutWaitlistRow } from "../src/components/sold-out-waitlist-row";
import { BakerSpecialCard } from "../src/components/baker-special-card";
import { BreadBoxSubscriptionRow } from "../src/components/bread-box-subscription-row";
import { FlavorSamplerTile } from "../src/components/flavor-sampler-tile";

describe("bakery family", () => {
  it("CakeBuildRow changes tiers, flavor and servings and works out the total", () => {
    const fn = vi.fn();
    render(<CakeBuildRow cake="Celebration cake" perServing={4} onValueChange={fn} />);
    expect(screen.getByText(/1 tier, vanilla bean, serves 12. Total \$48.00/)).toBeTruthy();
    fireEvent.click(screen.getByRole("radio", { name: "2 tiers" }));
    fireEvent.click(screen.getByRole("radio", { name: "Lemon curd" }));
    fireEvent.click(screen.getByRole("button", { name: "More servings" }));
    expect(screen.getByText(/2 tiers, lemon curd, serves 14. Total \$64.40/)).toBeTruthy();
    expect(fn).toHaveBeenLastCalledWith({ tiers: 2, flavor: "Lemon curd", servings: 14 });
  });
  it("CakeBuildRow stops servings at the smallest size", () => {
    render(<CakeBuildRow cake="x" perServing={4} defaultValue={{ tiers: 1, flavor: "Vanilla bean", servings: 6 }} />);
    expect((screen.getByRole("button", { name: "Fewer servings" }) as HTMLButtonElement).disabled).toBe(true);
  });
  it("FreshBatchTile counts what is left and words the state", () => {
    const { rerender } = render(<FreshBatchTile item="Sourdough" bakedAt="6:30 am" left={10} total={12} />);
    expect(screen.getByText("10 of 12 left")).toBeTruthy();
    expect(screen.getByText("Fresh")).toBeTruthy();
    expect(screen.getByRole("meter").getAttribute("aria-valuenow")).toBe("10");
    rerender(<FreshBatchTile item="Sourdough" bakedAt="6:30 am" left={2} total={12} />);
    expect(screen.getByText("Nearly gone")).toBeTruthy();
    rerender(<FreshBatchTile item="Sourdough" bakedAt="6:30 am" left={0} total={12} />);
    expect(screen.getByText("Sold out")).toBeTruthy();
  });
  it("AllergenLabelChip says the full phrase for each level", () => {
    const { rerender } = render(<AllergenLabelChip allergen="nuts" level="contains" />);
    expect(screen.getByText("Contains nuts")).toBeTruthy();
    rerender(<AllergenLabelChip allergen="sesame" level="may-contain" />);
    expect(screen.getByText("May contain sesame")).toBeTruthy();
    rerender(<AllergenLabelChip allergen="gluten" level="free" />);
    expect(screen.getByText("Free from gluten")).toBeTruthy();
  });
  it("BakeCountdownRow shows the timer, progress and stage words", () => {
    const { rerender } = render(<BakeCountdownRow item="Baguettes" remaining={605} total={1200} />);
    expect(screen.getByRole("timer").textContent).toBe("10:05");
    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("50");
    expect(screen.getByText("In the oven")).toBeTruthy();
    rerender(<BakeCountdownRow item="Baguettes" remaining={30} total={1200} />);
    expect(screen.getByText("Almost done")).toBeTruthy();
    rerender(<BakeCountdownRow item="Baguettes" remaining={0} total={1200} />);
    expect(screen.getByText("Out of the oven")).toBeTruthy();
    expect(screen.getByRole("timer").textContent).toBe("0:00");
  });
  it("LoafSliceRow picks a slice style", () => {
    const fn = vi.fn();
    render(<LoafSliceRow loaf="Seeded rye" onValueChange={fn} />);
    expect(screen.getByRole("radio", { name: "Whole" }).getAttribute("aria-checked")).toBe("true");
    fireEvent.click(screen.getByRole("radio", { name: "Thick sliced" }));
    expect(fn).toHaveBeenCalledWith("thick");
    expect(screen.getByRole("radio", { name: "Thick sliced" }).getAttribute("aria-checked")).toBe("true");
  });
  it("CakeMessageRow counts characters, previews and flags the limit", () => {
    const fn = vi.fn();
    render(<CakeMessageRow maxLength={10} onTextChange={fn} />);
    expect(screen.getByText("0 of 10 characters")).toBeTruthy();
    expect(screen.getByText("Nothing written")).toBeTruthy();
    fireEvent.change(screen.getByLabelText("Message on the cake"), { target: { value: "Happy 30th!" } });
    expect(fn).toHaveBeenCalledWith("Happy 30th!");
    expect(screen.getByText("Happy 30th!")).toBeTruthy();
    expect(screen.getByText("11 of 10 characters. Limit reached")).toBeTruthy();
  });
  it("PickupSlotRow words room left and disables full slots", () => {
    const fn = vi.fn();
    const { rerender } = render(<PickupSlotRow window="9:00 to 9:30" left={8} onClick={fn} />);
    expect(screen.getByText("Plenty of room")).toBeTruthy();
    fireEvent.click(screen.getByRole("radio"));
    expect(fn).toHaveBeenCalled();
    rerender(<PickupSlotRow window="9:00 to 9:30" left={2} chosen />);
    expect(screen.getByText("2 left")).toBeTruthy();
    expect(screen.getByRole("radio").getAttribute("aria-checked")).toBe("true");
    rerender(<PickupSlotRow window="9:00 to 9:30" left={0} />);
    expect(screen.getByText("Full")).toBeTruthy();
    expect((screen.getByRole("radio") as HTMLButtonElement).disabled).toBe(true);
  });
  it("BoxBuilderRow fills the box and stops adding when full", () => {
    const fn = vi.fn();
    render(<BoxBuilderRow size={4} items={["Plain croissant", "Pain au chocolat"]} onValueChange={fn} />);
    expect(screen.getByText("0 of 4 chosen")).toBeTruthy();
    const add = screen.getByRole("button", { name: "Add one Plain croissant" });
    fireEvent.click(add); fireEvent.click(add); fireEvent.click(add);
    fireEvent.click(screen.getByRole("button", { name: "Add one Pain au chocolat" }));
    expect(screen.getByText("4 of 4 chosen. Box is full")).toBeTruthy();
    expect((screen.getByRole("button", { name: "Add one Plain croissant" }) as HTMLButtonElement).disabled).toBe(true);
    expect(screen.getByRole("meter").getAttribute("aria-valuenow")).toBe("4");
    fireEvent.click(screen.getByRole("button", { name: "Remove one Plain croissant" }));
    expect(screen.getByText("3 of 4 chosen")).toBeTruthy();
  });
  it("SoldOutWaitlistRow joins and leaves and says the place in line", () => {
    const j = vi.fn(), l = vi.fn();
    const { rerender } = render(<SoldOutWaitlistRow item="Cinnamon knot" back="Back Saturday" onJoin={j} onLeave={l} />);
    expect(screen.getByText("Sold out. Back Saturday")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Join waitlist" }));
    expect(j).toHaveBeenCalled();
    rerender(<SoldOutWaitlistRow item="Cinnamon knot" back="Back Saturday" position={3} onLeave={l} />);
    expect(screen.getByText("On the waitlist, 3rd in line")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Leave waitlist" }));
    expect(l).toHaveBeenCalled();
  });
  it("BakerSpecialCard shows the note, baker and what is left", () => {
    const fn = vi.fn();
    const { rerender } = render(<BakerSpecialCard name="Fig and walnut loaf" note="Figs came in this morning." baker="Ines" price={7.5} days="Saturday only" left={6} onOrder={fn} />);
    expect(screen.getByText("Baker special, Saturday only")).toBeTruthy();
    expect(screen.getByText("Ines, head baker")).toBeTruthy();
    expect(screen.getByText("Only 6 left in this run")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Order" }));
    expect(fn).toHaveBeenCalled();
    rerender(<BakerSpecialCard name="x" note="y" baker="Ines" price={7.5} days="d" left={0} onOrder={fn} />);
    expect(screen.getByText("Sold out")).toBeTruthy();
    expect((screen.getByRole("button", { name: "Order" }) as HTMLButtonElement).disabled).toBe(true);
  });
  it("BreadBoxSubscriptionRow words paused and active and wires the switch", () => {
    const fn = vi.fn();
    const { rerender } = render(<BreadBoxSubscriptionRow plan="Weekly sourdough box" contents="1 sourdough, 1 rye" next="Sat 16 Mar" price={14} paused={false} onPausedChange={fn} />);
    expect(screen.getByText("Next box Sat 16 Mar, $14.00")).toBeTruthy();
    fireEvent.click(screen.getByRole("switch", { name: "Pause subscription" }));
    expect(fn).toHaveBeenCalledWith(true);
    rerender(<BreadBoxSubscriptionRow plan="Weekly sourdough box" contents="x" next="Sat 16 Mar" price={14} paused />);
    expect(screen.getByText("Paused, no box coming")).toBeTruthy();
    expect(screen.getByRole("switch").getAttribute("aria-checked")).toBe("true");
  });
  it("FlavorSamplerTile limits picks and counts them", () => {
    const fn = vi.fn();
    render(<FlavorSamplerTile flavors={["Lemon", "Pistachio", "Raspberry", "Salted caramel"]} pick={2} onValueChange={fn} />);
    expect(screen.getByText("0 of 2 picked")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Lemon" }));
    fireEvent.click(screen.getByRole("button", { name: "Pistachio" }));
    expect(fn).toHaveBeenLastCalledWith(["Lemon", "Pistachio"]);
    expect(screen.getByText("2 of 2 picked. Sampler is full")).toBeTruthy();
    expect((screen.getByRole("button", { name: "Raspberry" }) as HTMLButtonElement).disabled).toBe(true);
    expect(screen.getByRole("button", { name: "Lemon" }).getAttribute("aria-pressed")).toBe("true");
    fireEvent.click(screen.getByRole("button", { name: "Lemon" }));
    expect(screen.getByText("1 of 2 picked")).toBeTruthy();
  });
});
