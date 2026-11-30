import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { PotterystudioMemberCardRow, PotterystudioShelfRentRow, PotterystudioClayDeliveryRow, PotterystudioFloorMopRow, PotterystudioSinkTrapRow, PotterystudioDustMaskRow, PotterystudioPlasterBatRow, PotterystudioNoticeBoardRow, PotterystudioCoffeeUrnRow, PotterystudioUnclaimedPotRow, PotterystudioFirstAidBoxRow, PotterystudioOpenDayPosterRow } from "../src";

describe("potterystudio rows", () => {
  it("PotterystudioMemberCardRow says Scanned or Not scanned", () => {
    const { rerender } = render(<PotterystudioMemberCardRow member="Card for member 204" scanned />);
    expect(screen.getByText("Card for member 204")).toBeInTheDocument();
    expect(screen.getByText("Scanned")).toBeInTheDocument();
    rerender(<PotterystudioMemberCardRow member="Card for member 311" scanned={false} />);
    expect(screen.getByText("Card for member 311")).toBeInTheDocument();
    expect(screen.getByText("Not scanned")).toBeInTheDocument();
  });
  it("PotterystudioShelfRentRow says Paid or Unpaid", () => {
    const { rerender } = render(<PotterystudioShelfRentRow rent="Rent for shelf A3" paid />);
    expect(screen.getByText("Rent for shelf A3")).toBeInTheDocument();
    expect(screen.getByText("Paid")).toBeInTheDocument();
    rerender(<PotterystudioShelfRentRow rent="Rent for shelf B7" paid={false} />);
    expect(screen.getByText("Rent for shelf B7")).toBeInTheDocument();
    expect(screen.getByText("Unpaid")).toBeInTheDocument();
  });
  it("PotterystudioClayDeliveryRow says Arrived or Due", () => {
    const { rerender } = render(<PotterystudioClayDeliveryRow delivery="Order of white stoneware" arrived />);
    expect(screen.getByText("Order of white stoneware")).toBeInTheDocument();
    expect(screen.getByText("Arrived")).toBeInTheDocument();
    rerender(<PotterystudioClayDeliveryRow delivery="Order of red earthenware" arrived={false} />);
    expect(screen.getByText("Order of red earthenware")).toBeInTheDocument();
    expect(screen.getByText("Due")).toBeInTheDocument();
  });
  it("PotterystudioFloorMopRow says Mopped or Not mopped", () => {
    const { rerender } = render(<PotterystudioFloorMopRow floor="Floor by the wheels" mopped />);
    expect(screen.getByText("Floor by the wheels")).toBeInTheDocument();
    expect(screen.getByText("Mopped")).toBeInTheDocument();
    rerender(<PotterystudioFloorMopRow floor="Floor by the sinks" mopped={false} />);
    expect(screen.getByText("Floor by the sinks")).toBeInTheDocument();
    expect(screen.getByText("Not mopped")).toBeInTheDocument();
  });
  it("PotterystudioSinkTrapRow says Cleared or Blocked", () => {
    const { rerender } = render(<PotterystudioSinkTrapRow trap="Trap on the large sink" cleared />);
    expect(screen.getByText("Trap on the large sink")).toBeInTheDocument();
    expect(screen.getByText("Cleared")).toBeInTheDocument();
    rerender(<PotterystudioSinkTrapRow trap="Trap on the hand sink" cleared={false} />);
    expect(screen.getByText("Trap on the hand sink")).toBeInTheDocument();
    expect(screen.getByText("Blocked")).toBeInTheDocument();
  });
  it("PotterystudioDustMaskRow says Stocked or Short", () => {
    const { rerender } = render(<PotterystudioDustMaskRow masks="Masks in the front drawer" stocked />);
    expect(screen.getByText("Masks in the front drawer")).toBeInTheDocument();
    expect(screen.getByText("Stocked")).toBeInTheDocument();
    rerender(<PotterystudioDustMaskRow masks="Masks in the glaze room" stocked={false} />);
    expect(screen.getByText("Masks in the glaze room")).toBeInTheDocument();
    expect(screen.getByText("Short")).toBeInTheDocument();
  });
  it("PotterystudioPlasterBatRow says Dry or Damp", () => {
    const { rerender } = render(<PotterystudioPlasterBatRow plaster="Bats from the wedging table" dry />);
    expect(screen.getByText("Bats from the wedging table")).toBeInTheDocument();
    expect(screen.getByText("Dry")).toBeInTheDocument();
    rerender(<PotterystudioPlasterBatRow plaster="Bats from the wheel room" dry={false} />);
    expect(screen.getByText("Bats from the wheel room")).toBeInTheDocument();
    expect(screen.getByText("Damp")).toBeInTheDocument();
  });
  it("PotterystudioNoticeBoardRow says Updated or Out of date", () => {
    const { rerender } = render(<PotterystudioNoticeBoardRow notice="Board by the entrance" updated />);
    expect(screen.getByText("Board by the entrance")).toBeInTheDocument();
    expect(screen.getByText("Updated")).toBeInTheDocument();
    rerender(<PotterystudioNoticeBoardRow notice="Board in the kitchen" updated={false} />);
    expect(screen.getByText("Board in the kitchen")).toBeInTheDocument();
    expect(screen.getByText("Out of date")).toBeInTheDocument();
  });
  it("PotterystudioCoffeeUrnRow says Ready or Off", () => {
    const { rerender } = render(<PotterystudioCoffeeUrnRow urn="Urn in the kitchen" ready />);
    expect(screen.getByText("Urn in the kitchen")).toBeInTheDocument();
    expect(screen.getByText("Ready")).toBeInTheDocument();
    rerender(<PotterystudioCoffeeUrnRow urn="Urn in the garden room" ready={false} />);
    expect(screen.getByText("Urn in the garden room")).toBeInTheDocument();
    expect(screen.getByText("Off")).toBeInTheDocument();
  });
  it("PotterystudioUnclaimedPotRow says Labelled or Unlabelled", () => {
    const { rerender } = render(<PotterystudioUnclaimedPotRow pot="Pot on the amnesty shelf" labelled />);
    expect(screen.getByText("Pot on the amnesty shelf")).toBeInTheDocument();
    expect(screen.getByText("Labelled")).toBeInTheDocument();
    rerender(<PotterystudioUnclaimedPotRow pot="Pot on the window sill" labelled={false} />);
    expect(screen.getByText("Pot on the window sill")).toBeInTheDocument();
    expect(screen.getByText("Unlabelled")).toBeInTheDocument();
  });
  it("PotterystudioFirstAidBoxRow says Complete or Incomplete", () => {
    const { rerender } = render(<PotterystudioFirstAidBoxRow kit="Box by the front desk" complete />);
    expect(screen.getByText("Box by the front desk")).toBeInTheDocument();
    expect(screen.getByText("Complete")).toBeInTheDocument();
    rerender(<PotterystudioFirstAidBoxRow kit="Box in the glaze room" complete={false} />);
    expect(screen.getByText("Box in the glaze room")).toBeInTheDocument();
    expect(screen.getByText("Incomplete")).toBeInTheDocument();
  });
  it("PotterystudioOpenDayPosterRow says Posted or Not posted", () => {
    const { rerender } = render(<PotterystudioOpenDayPosterRow poster="Poster for the spring sale" posted />);
    expect(screen.getByText("Poster for the spring sale")).toBeInTheDocument();
    expect(screen.getByText("Posted")).toBeInTheDocument();
    rerender(<PotterystudioOpenDayPosterRow poster="Poster for the autumn sale" posted={false} />);
    expect(screen.getByText("Poster for the autumn sale")).toBeInTheDocument();
    expect(screen.getByText("Not posted")).toBeInTheDocument();
  });
});
