import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { CakeorderSizeRow, CakeorderTierRow, CakeorderSpongeRow, CakeorderFrostingRow, CakeorderInscriptionRow, CakeorderTopperRow, CakeorderCandlesRow, CakeorderDietaryRow, CakeorderBoxRow, CakeorderBakeSlotRow, CakeorderDecoratingRow, CakeorderHandoverRow } from "../src";

describe("cakeorder rows", () => {
  it("CakeorderSizeRow says Confirmed or Not confirmed", () => {
    const { rerender } = render(<CakeorderSizeRow size="Serves 20" confirmed />);
    expect(screen.getByText("Serves 20")).toBeInTheDocument();
    expect(screen.getByText("Confirmed")).toBeInTheDocument();
    rerender(<CakeorderSizeRow size="Serves 40" confirmed={false} />);
    expect(screen.getByText("Serves 40")).toBeInTheDocument();
    expect(screen.getByText("Not confirmed")).toBeInTheDocument();
  });
  it("CakeorderTierRow says Planned or Not planned", () => {
    const { rerender } = render(<CakeorderTierRow tier="Two tiers" planned />);
    expect(screen.getByText("Two tiers")).toBeInTheDocument();
    expect(screen.getByText("Planned")).toBeInTheDocument();
    rerender(<CakeorderTierRow tier="Single tier" planned={false} />);
    expect(screen.getByText("Single tier")).toBeInTheDocument();
    expect(screen.getByText("Not planned")).toBeInTheDocument();
  });
  it("CakeorderSpongeRow says Chosen or Not chosen", () => {
    const { rerender } = render(<CakeorderSpongeRow sponge="Vanilla sponge" chosen />);
    expect(screen.getByText("Vanilla sponge")).toBeInTheDocument();
    expect(screen.getByText("Chosen")).toBeInTheDocument();
    rerender(<CakeorderSpongeRow sponge="Lemon sponge" chosen={false} />);
    expect(screen.getByText("Lemon sponge")).toBeInTheDocument();
    expect(screen.getByText("Not chosen")).toBeInTheDocument();
  });
  it("CakeorderFrostingRow says Matched or Not matched", () => {
    const { rerender } = render(<CakeorderFrostingRow frosting="Buttercream, ivory" matched />);
    expect(screen.getByText("Buttercream, ivory")).toBeInTheDocument();
    expect(screen.getByText("Matched")).toBeInTheDocument();
    rerender(<CakeorderFrostingRow frosting="Ganache, dark" matched={false} />);
    expect(screen.getByText("Ganache, dark")).toBeInTheDocument();
    expect(screen.getByText("Not matched")).toBeInTheDocument();
  });
  it("CakeorderInscriptionRow says Checked or Not checked", () => {
    const { rerender } = render(<CakeorderInscriptionRow inscription="Happy birthday Asha" checked />);
    expect(screen.getByText("Happy birthday Asha")).toBeInTheDocument();
    expect(screen.getByText("Checked")).toBeInTheDocument();
    rerender(<CakeorderInscriptionRow inscription="Congratulations Ravi" checked={false} />);
    expect(screen.getByText("Congratulations Ravi")).toBeInTheDocument();
    expect(screen.getByText("Not checked")).toBeInTheDocument();
  });
  it("CakeorderTopperRow says Supplied or Not supplied", () => {
    const { rerender } = render(<CakeorderTopperRow topper="Number 7 topper" supplied />);
    expect(screen.getByText("Number 7 topper")).toBeInTheDocument();
    expect(screen.getByText("Supplied")).toBeInTheDocument();
    rerender(<CakeorderTopperRow topper="Paper flag topper" supplied={false} />);
    expect(screen.getByText("Paper flag topper")).toBeInTheDocument();
    expect(screen.getByText("Not supplied")).toBeInTheDocument();
  });
  it("CakeorderCandlesRow says Added or Not added", () => {
    const { rerender } = render(<CakeorderCandlesRow candles="Candle set 7" added />);
    expect(screen.getByText("Candle set 7")).toBeInTheDocument();
    expect(screen.getByText("Added")).toBeInTheDocument();
    rerender(<CakeorderCandlesRow candles="Sparkler pair" added={false} />);
    expect(screen.getByText("Sparkler pair")).toBeInTheDocument();
    expect(screen.getByText("Not added")).toBeInTheDocument();
  });
  it("CakeorderDietaryRow says Noted or Not noted", () => {
    const { rerender } = render(<CakeorderDietaryRow dietary="Egg free" noted />);
    expect(screen.getByText("Egg free")).toBeInTheDocument();
    expect(screen.getByText("Noted")).toBeInTheDocument();
    rerender(<CakeorderDietaryRow dietary="Nut free" noted={false} />);
    expect(screen.getByText("Nut free")).toBeInTheDocument();
    expect(screen.getByText("Not noted")).toBeInTheDocument();
  });
  it("CakeorderBoxRow says Boxed or Not boxed", () => {
    const { rerender } = render(<CakeorderBoxRow box="Tall box 12 in" boxed />);
    expect(screen.getByText("Tall box 12 in")).toBeInTheDocument();
    expect(screen.getByText("Boxed")).toBeInTheDocument();
    rerender(<CakeorderBoxRow box="Flat box 10 in" boxed={false} />);
    expect(screen.getByText("Flat box 10 in")).toBeInTheDocument();
    expect(screen.getByText("Not boxed")).toBeInTheDocument();
  });
  it("CakeorderBakeSlotRow says Booked or Not booked", () => {
    const { rerender } = render(<CakeorderBakeSlotRow oven="Oven 2, 06:00" booked />);
    expect(screen.getByText("Oven 2, 06:00")).toBeInTheDocument();
    expect(screen.getByText("Booked")).toBeInTheDocument();
    rerender(<CakeorderBakeSlotRow oven="Oven 1, 09:00" booked={false} />);
    expect(screen.getByText("Oven 1, 09:00")).toBeInTheDocument();
    expect(screen.getByText("Not booked")).toBeInTheDocument();
  });
  it("CakeorderDecoratingRow says Finished or Not finished", () => {
    const { rerender } = render(<CakeorderDecoratingRow cake="Order 4410" finished />);
    expect(screen.getByText("Order 4410")).toBeInTheDocument();
    expect(screen.getByText("Finished")).toBeInTheDocument();
    rerender(<CakeorderDecoratingRow cake="Order 4411" finished={false} />);
    expect(screen.getByText("Order 4411")).toBeInTheDocument();
    expect(screen.getByText("Not finished")).toBeInTheDocument();
  });
  it("CakeorderHandoverRow says Handed over or Waiting", () => {
    const { rerender } = render(<CakeorderHandoverRow handover="Counter 1, 14:00" handed />);
    expect(screen.getByText("Counter 1, 14:00")).toBeInTheDocument();
    expect(screen.getByText("Handed over")).toBeInTheDocument();
    rerender(<CakeorderHandoverRow handover="Counter 2, 16:30" handed={false} />);
    expect(screen.getByText("Counter 2, 16:30")).toBeInTheDocument();
    expect(screen.getByText("Waiting")).toBeInTheDocument();
  });
});
