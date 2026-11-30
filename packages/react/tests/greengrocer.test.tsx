import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { GreengrocerChalkboardRow, GreengrocerCarrierBagRow, GreengrocerBruiseSortRow, GreengrocerMistingRow, GreengrocerTillRollRow, GreengrocerDoorstepBoxRow, GreengrocerFridgeTempRow, GreengrocerSampleBowlRow, GreengrocerStallCoverRow, GreengrocerHerbPotRow, GreengrocerPriceTicketRow, GreengrocerScalesCheckRow } from "../src";

describe("greengrocer rows", () => {
  it("GreengrocerChalkboardRow says Written or Not written", () => {
    const { rerender } = render(<GreengrocerChalkboardRow board="Specials for Monday" written />);
    expect(screen.getByText("Specials for Monday")).toBeInTheDocument();
    expect(screen.getByText("Written")).toBeInTheDocument();
    rerender(<GreengrocerChalkboardRow board="Specials for Tuesday" written={false} />);
    expect(screen.getByText("Specials for Tuesday")).toBeInTheDocument();
    expect(screen.getByText("Not written")).toBeInTheDocument();
  });
  it("GreengrocerCarrierBagRow says Stocked or Not stocked", () => {
    const { rerender } = render(<GreengrocerCarrierBagRow bags="Paper bags, large" stocked />);
    expect(screen.getByText("Paper bags, large")).toBeInTheDocument();
    expect(screen.getByText("Stocked")).toBeInTheDocument();
    rerender(<GreengrocerCarrierBagRow bags="Paper bags, small" stocked={false} />);
    expect(screen.getByText("Paper bags, small")).toBeInTheDocument();
    expect(screen.getByText("Not stocked")).toBeInTheDocument();
  });
  it("GreengrocerBruiseSortRow says Sorted or Not sorted", () => {
    const { rerender } = render(<GreengrocerBruiseSortRow fruit="Pears, front tray" sorted />);
    expect(screen.getByText("Pears, front tray")).toBeInTheDocument();
    expect(screen.getByText("Sorted")).toBeInTheDocument();
    rerender(<GreengrocerBruiseSortRow fruit="Plums, back tray" sorted={false} />);
    expect(screen.getByText("Plums, back tray")).toBeInTheDocument();
    expect(screen.getByText("Not sorted")).toBeInTheDocument();
  });
  it("GreengrocerMistingRow says Misted or Dry", () => {
    const { rerender } = render(<GreengrocerMistingRow greens="Lettuce and chard" misted />);
    expect(screen.getByText("Lettuce and chard")).toBeInTheDocument();
    expect(screen.getByText("Misted")).toBeInTheDocument();
    rerender(<GreengrocerMistingRow greens="Spinach and kale" misted={false} />);
    expect(screen.getByText("Spinach and kale")).toBeInTheDocument();
    expect(screen.getByText("Dry")).toBeInTheDocument();
  });
  it("GreengrocerTillRollRow says Loaded or Empty", () => {
    const { rerender } = render(<GreengrocerTillRollRow roll="Till 1 roll" loaded />);
    expect(screen.getByText("Till 1 roll")).toBeInTheDocument();
    expect(screen.getByText("Loaded")).toBeInTheDocument();
    rerender(<GreengrocerTillRollRow roll="Till 2 roll" loaded={false} />);
    expect(screen.getByText("Till 2 roll")).toBeInTheDocument();
    expect(screen.getByText("Empty")).toBeInTheDocument();
  });
  it("GreengrocerDoorstepBoxRow says Left or Not left", () => {
    const { rerender } = render(<GreengrocerDoorstepBoxRow box="Box for number 12" left />);
    expect(screen.getByText("Box for number 12")).toBeInTheDocument();
    expect(screen.getByText("Left")).toBeInTheDocument();
    rerender(<GreengrocerDoorstepBoxRow box="Box for number 40" left={false} />);
    expect(screen.getByText("Box for number 40")).toBeInTheDocument();
    expect(screen.getByText("Not left")).toBeInTheDocument();
  });
  it("GreengrocerFridgeTempRow says Cold or Warm", () => {
    const { rerender } = render(<GreengrocerFridgeTempRow fridge="Fridge by the window" cold />);
    expect(screen.getByText("Fridge by the window")).toBeInTheDocument();
    expect(screen.getByText("Cold")).toBeInTheDocument();
    rerender(<GreengrocerFridgeTempRow fridge="Fridge at the back" cold={false} />);
    expect(screen.getByText("Fridge at the back")).toBeInTheDocument();
    expect(screen.getByText("Warm")).toBeInTheDocument();
  });
  it("GreengrocerSampleBowlRow says Out or Away", () => {
    const { rerender } = render(<GreengrocerSampleBowlRow bowl="Bowl of cherry tomatoes" out />);
    expect(screen.getByText("Bowl of cherry tomatoes")).toBeInTheDocument();
    expect(screen.getByText("Out")).toBeInTheDocument();
    rerender(<GreengrocerSampleBowlRow bowl="Bowl of grapes" out={false} />);
    expect(screen.getByText("Bowl of grapes")).toBeInTheDocument();
    expect(screen.getByText("Away")).toBeInTheDocument();
  });
  it("GreengrocerStallCoverRow says Covered or Uncovered", () => {
    const { rerender } = render(<GreengrocerStallCoverRow cover="Cover for the outside stall" covered />);
    expect(screen.getByText("Cover for the outside stall")).toBeInTheDocument();
    expect(screen.getByText("Covered")).toBeInTheDocument();
    rerender(<GreengrocerStallCoverRow cover="Cover for the side stall" covered={false} />);
    expect(screen.getByText("Cover for the side stall")).toBeInTheDocument();
    expect(screen.getByText("Uncovered")).toBeInTheDocument();
  });
  it("GreengrocerHerbPotRow says Watered or Not watered", () => {
    const { rerender } = render(<GreengrocerHerbPotRow herbs="Basil and mint" watered />);
    expect(screen.getByText("Basil and mint")).toBeInTheDocument();
    expect(screen.getByText("Watered")).toBeInTheDocument();
    rerender(<GreengrocerHerbPotRow herbs="Thyme and sage" watered={false} />);
    expect(screen.getByText("Thyme and sage")).toBeInTheDocument();
    expect(screen.getByText("Not watered")).toBeInTheDocument();
  });
  it("GreengrocerPriceTicketRow says Updated or Not updated", () => {
    const { rerender } = render(<GreengrocerPriceTicketRow ticket="Ticket for apples" updated />);
    expect(screen.getByText("Ticket for apples")).toBeInTheDocument();
    expect(screen.getByText("Updated")).toBeInTheDocument();
    rerender(<GreengrocerPriceTicketRow ticket="Ticket for carrots" updated={false} />);
    expect(screen.getByText("Ticket for carrots")).toBeInTheDocument();
    expect(screen.getByText("Not updated")).toBeInTheDocument();
  });
  it("GreengrocerScalesCheckRow says Calibrated or Not calibrated", () => {
    const { rerender } = render(<GreengrocerScalesCheckRow scales="Scales on the counter" calibrated />);
    expect(screen.getByText("Scales on the counter")).toBeInTheDocument();
    expect(screen.getByText("Calibrated")).toBeInTheDocument();
    rerender(<GreengrocerScalesCheckRow scales="Scales by the door" calibrated={false} />);
    expect(screen.getByText("Scales by the door")).toBeInTheDocument();
    expect(screen.getByText("Not calibrated")).toBeInTheDocument();
  });
});
