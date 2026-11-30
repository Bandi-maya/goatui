import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { CartshedCartShaftRow, CartshedHayBaleRow, CartshedFeedBinRow, CartshedTackChestRow, CartshedHalterPegRow, CartshedHandbarrowRow, CartshedGreasePotRow, CartshedTroughRow, CartshedOatSackRow, CartshedHoistPulleyRow, CartshedRopeCoilRow, CartshedWhetstoneRow } from "../src";

describe("cartshed rows", () => {
  it("CartshedCartShaftRow says Painted or Bare", () => {
    const { rerender } = render(<CartshedCartShaftRow shaft="Shafts on the long cart" painted />);
    expect(screen.getByText("Shafts on the long cart")).toBeInTheDocument();
    expect(screen.getByText("Painted")).toBeInTheDocument();
    rerender(<CartshedCartShaftRow shaft="Shafts on the dray" painted={false} />);
    expect(screen.getByText("Shafts on the dray")).toBeInTheDocument();
    expect(screen.getByText("Bare")).toBeInTheDocument();
  });
  it("CartshedHayBaleRow says Dry or Damp", () => {
    const { rerender } = render(<CartshedHayBaleRow bale="Bale at the loft hatch" dry />);
    expect(screen.getByText("Bale at the loft hatch")).toBeInTheDocument();
    expect(screen.getByText("Dry")).toBeInTheDocument();
    rerender(<CartshedHayBaleRow bale="Bale by the doors" dry={false} />);
    expect(screen.getByText("Bale by the doors")).toBeInTheDocument();
    expect(screen.getByText("Damp")).toBeInTheDocument();
  });
  it("CartshedFeedBinRow says Filled or Empty", () => {
    const { rerender } = render(<CartshedFeedBinRow bin="Bin by the stall partition" filled />);
    expect(screen.getByText("Bin by the stall partition")).toBeInTheDocument();
    expect(screen.getByText("Filled")).toBeInTheDocument();
    rerender(<CartshedFeedBinRow bin="Bin under the loft hatch" filled={false} />);
    expect(screen.getByText("Bin under the loft hatch")).toBeInTheDocument();
    expect(screen.getByText("Empty")).toBeInTheDocument();
  });
  it("CartshedTackChestRow says Locked or Unlocked", () => {
    const { rerender } = render(<CartshedTackChestRow chest="Chest under the window" locked />);
    expect(screen.getByText("Chest under the window")).toBeInTheDocument();
    expect(screen.getByText("Locked")).toBeInTheDocument();
    rerender(<CartshedTackChestRow chest="Chest by the doors" locked={false} />);
    expect(screen.getByText("Chest by the doors")).toBeInTheDocument();
    expect(screen.getByText("Unlocked")).toBeInTheDocument();
  });
  it("CartshedHalterPegRow says Occupied or Free", () => {
    const { rerender } = render(<CartshedHalterPegRow peg="Peg by the stable door" occupied />);
    expect(screen.getByText("Peg by the stable door")).toBeInTheDocument();
    expect(screen.getByText("Occupied")).toBeInTheDocument();
    rerender(<CartshedHalterPegRow peg="Peg by the tack chest" occupied={false} />);
    expect(screen.getByText("Peg by the tack chest")).toBeInTheDocument();
    expect(screen.getByText("Free")).toBeInTheDocument();
  });
  it("CartshedHandbarrowRow says Loaded or Empty", () => {
    const { rerender } = render(<CartshedHandbarrowRow barrow="Barrow by the feed bins" loaded />);
    expect(screen.getByText("Barrow by the feed bins")).toBeInTheDocument();
    expect(screen.getByText("Loaded")).toBeInTheDocument();
    rerender(<CartshedHandbarrowRow barrow="Barrow by the doors" loaded={false} />);
    expect(screen.getByText("Barrow by the doors")).toBeInTheDocument();
    expect(screen.getByText("Empty")).toBeInTheDocument();
  });
  it("CartshedGreasePotRow says Full or Low", () => {
    const { rerender } = render(<CartshedGreasePotRow pot="Pot on the shaft bench" full />);
    expect(screen.getByText("Pot on the shaft bench")).toBeInTheDocument();
    expect(screen.getByText("Full")).toBeInTheDocument();
    rerender(<CartshedGreasePotRow pot="Pot on the shelf" full={false} />);
    expect(screen.getByText("Pot on the shelf")).toBeInTheDocument();
    expect(screen.getByText("Low")).toBeInTheDocument();
  });
  it("CartshedTroughRow says Scrubbed or Foul", () => {
    const { rerender } = render(<CartshedTroughRow trough="Trough in the yard" scrubbed />);
    expect(screen.getByText("Trough in the yard")).toBeInTheDocument();
    expect(screen.getByText("Scrubbed")).toBeInTheDocument();
    rerender(<CartshedTroughRow trough="Trough by the pump" scrubbed={false} />);
    expect(screen.getByText("Trough by the pump")).toBeInTheDocument();
    expect(screen.getByText("Foul")).toBeInTheDocument();
  });
  it("CartshedOatSackRow says Sealed or Opened", () => {
    const { rerender } = render(<CartshedOatSackRow sack="Sack on the loft boards" sealed />);
    expect(screen.getByText("Sack on the loft boards")).toBeInTheDocument();
    expect(screen.getByText("Sealed")).toBeInTheDocument();
    rerender(<CartshedOatSackRow sack="Sack by the feed bins" sealed={false} />);
    expect(screen.getByText("Sack by the feed bins")).toBeInTheDocument();
    expect(screen.getByText("Opened")).toBeInTheDocument();
  });
  it("CartshedHoistPulleyRow says Rigged or Stowed", () => {
    const { rerender } = render(<CartshedHoistPulleyRow pulley="Pulley over the loft hatch" rigged />);
    expect(screen.getByText("Pulley over the loft hatch")).toBeInTheDocument();
    expect(screen.getByText("Rigged")).toBeInTheDocument();
    rerender(<CartshedHoistPulleyRow pulley="Pulley over the cart bay" rigged={false} />);
    expect(screen.getByText("Pulley over the cart bay")).toBeInTheDocument();
    expect(screen.getByText("Stowed")).toBeInTheDocument();
  });
  it("CartshedRopeCoilRow says Tarred or Untarred", () => {
    const { rerender } = render(<CartshedRopeCoilRow coil="Coil on the wall peg" tarred />);
    expect(screen.getByText("Coil on the wall peg")).toBeInTheDocument();
    expect(screen.getByText("Tarred")).toBeInTheDocument();
    rerender(<CartshedRopeCoilRow coil="Coil on the cart bed" tarred={false} />);
    expect(screen.getByText("Coil on the cart bed")).toBeInTheDocument();
    expect(screen.getByText("Untarred")).toBeInTheDocument();
  });
  it("CartshedWhetstoneRow says Flat or Hollowed", () => {
    const { rerender } = render(<CartshedWhetstoneRow stone="Stone on the workbench" flat />);
    expect(screen.getByText("Stone on the workbench")).toBeInTheDocument();
    expect(screen.getByText("Flat")).toBeInTheDocument();
    rerender(<CartshedWhetstoneRow stone="Stone by the door" flat={false} />);
    expect(screen.getByText("Stone by the door")).toBeInTheDocument();
    expect(screen.getByText("Hollowed")).toBeInTheDocument();
  });
});
