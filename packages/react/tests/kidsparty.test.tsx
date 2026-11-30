import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { RsvpCountTile } from "../src/components/rsvp-count-tile";
import { CakePickupRow } from "../src/components/cake-pickup-row";
import { PartyThemeCard } from "../src/components/party-theme-card";
import { GoodieBagItemRow } from "../src/components/goodie-bag-item-row";
import { ActivityScheduleRow } from "../src/components/activity-schedule-row";
import { VenueWindowRow } from "../src/components/venue-window-row";
import { GuestAllergyRow } from "../src/components/guest-allergy-row";
import { ThankYouStatusRow } from "../src/components/thank-you-status-row";
import { BalloonSwatchRow } from "../src/components/balloon-swatch-row";
import { PartyBudgetTile } from "../src/components/party-budget-tile";
import { EntertainerBookingRow } from "../src/components/entertainer-booking-row";
import { GiftTrackerRow } from "../src/components/gift-tracker-row";

describe("kids party family", () => {
  it("RsvpCountTile counts those waiting and says when everyone answered", () => {
    const { rerender } = render(<RsvpCountTile invited={16} yes={9} maybe={3} no={1} />);
    expect(screen.getByText("Still waiting on 3")).toBeTruthy();
    expect(screen.getByText("Waiting 3")).toBeTruthy();
    expect(screen.getByRole("img", { name: "9 yes, 3 maybe, 1 no, 3 waiting" })).toBeTruthy();
    rerender(<RsvpCountTile invited={4} yes={3} maybe={0} no={1} />);
    expect(screen.getByText("Everyone has answered")).toBeTruthy();
  });
  it("CakePickupRow words each stage and offers Mark collected only when ready", () => {
    const fn = vi.fn();
    const { rerender } = render(<CakePickupRow cake="Sponge" bakery="Pip's" pickup="Sat 9:30" status="ordered" onCollect={fn} />);
    expect(screen.getByText("Ordered")).toBeTruthy();
    expect(screen.queryByRole("button")).toBeNull();
    rerender(<CakePickupRow cake="Sponge" bakery="Pip's" pickup="Sat 9:30" status="ready" onCollect={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Mark collected" }));
    expect(fn).toHaveBeenCalledTimes(1);
    rerender(<CakePickupRow cake="Sponge" bakery="Pip's" pickup="Sat 9:30" status="collected" />);
    expect(screen.getByText("Collected")).toBeTruthy();
  });
  it("PartyThemeCard is a radio that shows Chosen", () => {
    const fn = vi.fn();
    const { rerender } = render(<PartyThemeCard theme="Space" note="Rockets" ages="Ages 4 to 8" onClick={fn} />);
    const r = screen.getByRole("radio");
    expect(r.getAttribute("aria-checked")).toBe("false");
    fireEvent.click(r);
    expect(fn).toHaveBeenCalledTimes(1);
    rerender(<PartyThemeCard theme="Space" note="Rockets" ages="Ages 4 to 8" chosen />);
    expect(screen.getByText("Chosen")).toBeTruthy();
    expect(screen.getByRole("radio").getAttribute("aria-checked")).toBe("true");
  });
  it("GoodieBagItemRow steps packed bags within limits and says All bags packed", () => {
    const fn = vi.fn();
    render(<GoodieBagItemRow item="Wand" perBag={1} bags={2} onPackedChange={fn} />);
    expect((screen.getByRole("button", { name: "Fewer bags packed with Wand" }) as HTMLButtonElement).disabled).toBe(true);
    fireEvent.click(screen.getByRole("button", { name: "More bags packed with Wand" }));
    expect(screen.getByText("1 of 2 bags")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "More bags packed with Wand" }));
    expect(screen.getByText("All bags packed")).toBeTruthy();
    expect(fn).toHaveBeenLastCalledWith(2);
    expect((screen.getByRole("button", { name: "More bags packed with Wand" }) as HTMLButtonElement).disabled).toBe(true);
  });
  it("ActivityScheduleRow words the energy level", () => {
    const { rerender } = render(<ActivityScheduleRow time="2:00 pm" activity="Parcel" minutes={20} energy="calm" lead="Jo" />);
    expect(screen.getByText("Calm")).toBeTruthy();
    expect(screen.getByText("20 min, led by Jo")).toBeTruthy();
    rerender(<ActivityScheduleRow time="2:00 pm" activity="Parcel" minutes={20} energy="wild" lead="Jo" />);
    expect(screen.getByText("Wild")).toBeTruthy();
  });
  it("VenueWindowRow adds up the hire time and labels each part", () => {
    render(<VenueWindowRow venue="Hall" day="Sat" starts="1:00 pm" setup={30} party={120} cleanup={30} />);
    expect(screen.getByText("Hired for 3 h")).toBeTruthy();
    expect(screen.getByText("Party 120 min")).toBeTruthy();
    expect(screen.getByRole("img", { name: "Setup 30 minutes, party 120 minutes, clean up 30 minutes" })).toBeTruthy();
  });
  it("GuestAllergyRow marks severe allergies in words and handles none", () => {
    const { rerender } = render(<GuestAllergyRow guest="Maya" allergies={[{ name: "Peanuts", severe: true }, { name: "Egg" }]} note="Carries a pen" />);
    expect(screen.getByText("Severe: Peanuts")).toBeTruthy();
    expect(screen.getByText("Check before serving")).toBeTruthy();
    expect(screen.getByText("Carries a pen")).toBeTruthy();
    rerender(<GuestAllergyRow guest="Zara" allergies={[]} />);
    expect(screen.getByText("No allergies told")).toBeTruthy();
  });
  it("ThankYouStatusRow moves through its stages and drops the button when sent", () => {
    const fn = vi.fn();
    render(<ThankYouStatusRow guest="Noah" gift="Puzzle" onStageChange={fn} />);
    expect(screen.getByText("Not written")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Mark written" }));
    expect(screen.getByText("Written, not sent")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Mark sent" }));
    expect(screen.getByText("Sent")).toBeTruthy();
    expect(screen.queryByRole("button")).toBeNull();
    expect(fn).toHaveBeenLastCalledWith("sent");
  });
  it("BalloonSwatchRow picks colours up to the limit and switches the rest off", () => {
    const fn = vi.fn();
    const c = [{ id: "a", label: "Ink", swatchClassName: "bg-foreground" }, { id: "b", label: "Sun", swatchClassName: "bg-primary" }, { id: "c", label: "Chalk", swatchClassName: "bg-muted" }];
    render(<BalloonSwatchRow colours={c} max={2} onValueChange={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Ink" }));
    fireEvent.click(screen.getByRole("button", { name: "Sun" }));
    expect(screen.getByText("2 of 2 colours picked, that is the limit")).toBeTruthy();
    expect((screen.getByRole("button", { name: "Chalk" }) as HTMLButtonElement).disabled).toBe(true);
    fireEvent.click(screen.getByRole("button", { name: "Ink" }));
    expect((screen.getByRole("button", { name: "Chalk" }) as HTMLButtonElement).disabled).toBe(false);
    expect(fn).toHaveBeenLastCalledWith(["b"]);
  });
  it("PartyBudgetTile shows what is left, over and the cost per child", () => {
    const { rerender } = render(<PartyBudgetTile budget={450} spent={312} guests={12} />);
    expect(screen.getByText("$138")).toBeTruthy();
    expect(screen.getByText("left")).toBeTruthy();
    expect(screen.getByText("$26 per child so far")).toBeTruthy();
    rerender(<PartyBudgetTile budget={300} spent={340} guests={0} />);
    expect(screen.getByText("$40")).toBeTruthy();
    expect(screen.getByText("over")).toBeTruthy();
    expect(screen.getByText("No guests yet")).toBeTruthy();
  });
  it("EntertainerBookingRow words its status and shows the action that fits", () => {
    const fn = vi.fn();
    const { rerender } = render(<EntertainerBookingRow entertainer="Marlow" act="Magic show" ages="Ages 4 to 8" when="3 pm" fee="$180" status="pencilled" needs={["A power socket"]} onAction={fn} />);
    expect(screen.getByText("Pencilled in")).toBeTruthy();
    expect(screen.getByText("A power socket")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Confirm booking" }));
    expect(fn).toHaveBeenCalledTimes(1);
    rerender(<EntertainerBookingRow entertainer="Marlow" act="Magic show" ages="Ages 4 to 8" when="3 pm" fee="$180" status="confirmed" />);
    expect(screen.getByText("Confirmed")).toBeTruthy();
    expect(screen.queryByRole("button")).toBeNull();
    rerender(<EntertainerBookingRow entertainer="Marlow" act="Magic show" ages="Ages 4 to 8" when="3 pm" fee="$180" status="cancelled" />);
    expect(screen.getByRole("button", { name: "Rebook" })).toBeTruthy();
  });
  it("GiftTrackerRow toggles noted and says so in words", () => {
    const fn = vi.fn();
    render(<GiftTrackerRow gift="Train set" from="Grandma" onNotedChange={fn} />);
    const b = screen.getByRole("checkbox");
    expect(screen.getByText("Not opened yet")).toBeTruthy();
    fireEvent.click(b);
    expect(screen.getByText("Noted for thank you")).toBeTruthy();
    expect(b.getAttribute("aria-checked")).toBe("true");
    expect(fn).toHaveBeenCalledWith(true);
  });
  it("forwards refs and className", () => {
    const r = React.createRef<HTMLDivElement>();
    render(<PartyBudgetTile ref={r} budget={1} spent={0} guests={1} className="zz" />);
    expect(r.current?.className).toContain("zz");
  });
});
