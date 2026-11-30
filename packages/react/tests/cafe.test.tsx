import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { DrinkBuildRow } from "../src/components/drink-build-row";
import { PickupReadyTile } from "../src/components/pickup-ready-tile";
import { LoyaltyStarsTile } from "../src/components/loyalty-stars-tile";
import { RewardRedeemRow } from "../src/components/reward-redeem-row";
import { BaristaNoteChip } from "../src/components/barista-note-chip";
import { SeasonalDrinkCard } from "../src/components/seasonal-drink-card";
import { QueueSpotTile } from "../src/components/queue-spot-tile";
import { TabShareRow } from "../src/components/tab-share-row";
import { RefillDiscountChip } from "../src/components/refill-discount-chip";
import { PastryAddOnRow } from "../src/components/pastry-add-on-row";
import { FavoriteOrderRow } from "../src/components/favorite-order-row";
import { StoreBusyChip } from "../src/components/store-busy-chip";

describe("cafe family", () => {
  it("DrinkBuildRow changes size, milk and shots and spells the order out", () => {
    const fn = vi.fn();
    render(<DrinkBuildRow drink="Flat white" onValueChange={fn} />);
    expect(screen.getByText("Medium, whole milk, 1 shot")).toBeTruthy();
    fireEvent.click(screen.getByRole("radio", { name: "Large" }));
    fireEvent.click(screen.getByRole("radio", { name: "Oat" }));
    fireEvent.click(screen.getByRole("button", { name: "Add a shot" }));
    expect(screen.getByText("Large, oat milk, 2 shots")).toBeTruthy();
    expect(fn).toHaveBeenLastCalledWith({ size: "large", milk: "Oat", shots: 2 });
    expect(screen.getByRole("radio", { name: "Large" }).getAttribute("aria-checked")).toBe("true");
  });
  it("DrinkBuildRow switches shot buttons off at the ends", () => {
    render(<DrinkBuildRow drink="Espresso" defaultValue={{ size: "small", milk: "Soy", shots: 0 }} maxShots={1} />);
    expect((screen.getByRole("button", { name: "Remove a shot" }) as HTMLButtonElement).disabled).toBe(true);
    fireEvent.click(screen.getByRole("button", { name: "Add a shot" }));
    expect((screen.getByRole("button", { name: "Add a shot" }) as HTMLButtonElement).disabled).toBe(true);
  });
  it("PickupReadyTile words each state and shows the arrive button only when ready", () => {
    const fn = vi.fn();
    const { rerender } = render(<PickupReadyTile orderNo="47" items="Flat white, croissant" status="preparing" onArrive={fn} />);
    expect(screen.getByRole("status").textContent).toBe("Being made");
    expect(screen.queryByRole("button")).toBeNull();
    rerender(<PickupReadyTile orderNo="47" items="x" status="ready" spot="Counter 2" onArrive={fn} />);
    expect(screen.getByRole("status").textContent).toBe("Ready for pickup");
    expect(screen.getByText("Collect at Counter 2")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "I am here" }));
    expect(fn).toHaveBeenCalled();
    rerender(<PickupReadyTile orderNo="47" items="x" status="collected" />);
    expect(screen.getByRole("status").textContent).toBe("Collected");
  });
  it("LoyaltyStarsTile counts stars and says how many are left", () => {
    const { rerender } = render(<LoyaltyStarsTile stars={7} goal={10} reward="a free drink" />);
    expect(screen.getByText("7 of 10 stars")).toBeTruthy();
    expect(screen.getByText("3 stars to go for a free drink")).toBeTruthy();
    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("7");
    rerender(<LoyaltyStarsTile stars={12} goal={10} reward="a free drink" />);
    expect(screen.getByText("Reward ready: a free drink")).toBeTruthy();
  });
  it("RewardRedeemRow disables Redeem when short and says by how much", () => {
    const fn = vi.fn();
    const { rerender } = render(<RewardRedeemRow reward="Free pastry" cost={8} balance={5} onRedeem={fn} />);
    expect((screen.getByRole("button", { name: "Redeem" }) as HTMLButtonElement).disabled).toBe(true);
    expect(screen.getByText("Need 3 more stars")).toBeTruthy();
    rerender(<RewardRedeemRow reward="Free pastry" cost={8} balance={9} onRedeem={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Redeem" }));
    expect(fn).toHaveBeenCalled();
    rerender(<RewardRedeemRow reward="Free pastry" cost={8} balance={9} redeemed />);
    expect(screen.getByText("Redeemed")).toBeTruthy();
    expect(screen.queryByRole("button")).toBeNull();
  });
  it("BaristaNoteChip labels the kind and removes the note", () => {
    const fn = vi.fn();
    render(<BaristaNoteChip kind="allergy" note="no nuts in syrup" onRemove={fn} />);
    expect(screen.getByText("Allergy:")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Remove note: no nuts in syrup" }));
    expect(fn).toHaveBeenCalled();
  });
  it("SeasonalDrinkCard shows tag, serve words, price and Add to order", () => {
    const fn = vi.fn();
    render(<SeasonalDrinkCard name="Maple oat latte" description="Maple and toasted oat." price={5.5} serve="both" until="Until 31 Dec" onAdd={fn} />);
    expect(screen.getByText("Seasonal, Until 31 Dec")).toBeTruthy();
    expect(screen.getByText("Hot or iced")).toBeTruthy();
    expect(screen.getByText("$5.50")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Add to order" }));
    expect(fn).toHaveBeenCalled();
  });
  it("QueueSpotTile words the place and the wait", () => {
    const { rerender } = render(<QueueSpotTile ahead={3} />);
    expect(screen.getByText("3 orders ahead")).toBeTruthy();
    expect(screen.getByText("About 6 min to wait.")).toBeTruthy();
    rerender(<QueueSpotTile ahead={1} minutesEach={3} />);
    expect(screen.getByText("1 order ahead")).toBeTruthy();
    expect(screen.getByText("About 3 min to wait.")).toBeTruthy();
    rerender(<QueueSpotTile ahead={0} />);
    expect(screen.getByText("You are next")).toBeTruthy();
    rerender(<QueueSpotTile ahead={12} />);
    expect(screen.getByText("+3")).toBeTruthy();
  });
  it("TabShareRow shows the percent and toggles paid", () => {
    const fn = vi.fn();
    render(<TabShareRow person="Maya" amount={8.5} total={25} onPaidChange={fn} />);
    expect(screen.getByText("34% of the tab, Owes $8.50")).toBeTruthy();
    fireEvent.click(screen.getByRole("checkbox", { name: "Maya paid" }));
    expect(fn).toHaveBeenCalledWith(true);
  });
  it("RefillDiscountChip words each state", () => {
    const { rerender } = render(<RefillDiscountChip amount="$1.00 off" state="available" />);
    expect(screen.getByRole("status").textContent).toBe("Refill available, $1.00 off");
    rerender(<RefillDiscountChip amount="$1.00 off" state="used" />);
    expect(screen.getByRole("status").textContent).toBe("Refill used today");
    rerender(<RefillDiscountChip amount="$1.00 off" state="not-eligible" />);
    expect(screen.getByRole("status").textContent).toBe("No refill with a paper cup");
  });
  it("PastryAddOnRow toggles added with aria-pressed", () => {
    const fn = vi.fn();
    render(<PastryAddOnRow pastry="Almond croissant" price={3.2} pairing="Goes with a flat white" allergens="Contains nuts" onAddedChange={fn} />);
    expect(screen.getByText("Contains nuts")).toBeTruthy();
    const b = screen.getByRole("button", { name: "Add Almond croissant" });
    expect(b.getAttribute("aria-pressed")).toBe("false");
    fireEvent.click(b);
    expect(fn).toHaveBeenCalledWith(true);
    expect(screen.getByRole("button", { name: "Added Almond croissant" }).getAttribute("aria-pressed")).toBe("true");
  });
  it("FavoriteOrderRow shows the summary, price and wires Order again", () => {
    const fn = vi.fn();
    render(<FavoriteOrderRow name="The usual" summary="Large oat flat white, 2 shots" price={5.4} last="Last ordered Tue" onReorder={fn} />);
    expect(screen.getByText("$5.40, Last ordered Tue")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Order again" }));
    expect(fn).toHaveBeenCalled();
  });
  it("StoreBusyChip words open, busy level and closed", () => {
    const { rerender } = render(<StoreBusyChip open time="7 pm" level="busy" />);
    expect(screen.getByRole("status").textContent).toBe("Open until 7 pmBusy");
    rerender(<StoreBusyChip open time="7 pm" level="quiet" />);
    expect(screen.getByRole("status").textContent).toBe("Open until 7 pmQuiet");
    rerender(<StoreBusyChip open={false} time="7 am" />);
    expect(screen.getByRole("status").textContent).toBe("Closed, opens 7 am");
  });
});
