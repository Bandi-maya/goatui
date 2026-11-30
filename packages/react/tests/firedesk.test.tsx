import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { FiredeskGlazeBatchRow, FiredeskTestTileRow, FiredeskConeRow, FiredeskKilnWashRow, FiredeskStiltRow, FiredeskShelfPackRow, FiredeskRampRow, FiredeskVentRow, FiredeskPeepholeRow, FiredeskSoakRow, FiredeskCoolDownRow, FiredeskCrackCheckRow } from "../src";

describe("firedesk rows", () => {
  it("FiredeskGlazeBatchRow says Mixed or Not mixed", () => {
    const { rerender } = render(<FiredeskGlazeBatchRow glaze="Celadon 2 kg" mixed />);
    expect(screen.getByText("Celadon 2 kg")).toBeInTheDocument();
    expect(screen.getByText("Mixed")).toBeInTheDocument();
    rerender(<FiredeskGlazeBatchRow glaze="Ash glaze 1 kg" mixed={false} />);
    expect(screen.getByText("Ash glaze 1 kg")).toBeInTheDocument();
    expect(screen.getByText("Not mixed")).toBeInTheDocument();
  });
  it("FiredeskTestTileRow says Fired or Not fired", () => {
    const { rerender } = render(<FiredeskTestTileRow tile="Tile 12" fired />);
    expect(screen.getByText("Tile 12")).toBeInTheDocument();
    expect(screen.getByText("Fired")).toBeInTheDocument();
    rerender(<FiredeskTestTileRow tile="Tile 13" fired={false} />);
    expect(screen.getByText("Tile 13")).toBeInTheDocument();
    expect(screen.getByText("Not fired")).toBeInTheDocument();
  });
  it("FiredeskConeRow says Placed or Not placed", () => {
    const { rerender } = render(<FiredeskConeRow cone="Cone 6 witness" placed />);
    expect(screen.getByText("Cone 6 witness")).toBeInTheDocument();
    expect(screen.getByText("Placed")).toBeInTheDocument();
    rerender(<FiredeskConeRow cone="Cone 5 witness" placed={false} />);
    expect(screen.getByText("Cone 5 witness")).toBeInTheDocument();
    expect(screen.getByText("Not placed")).toBeInTheDocument();
  });
  it("FiredeskKilnWashRow says Coated or Not coated", () => {
    const { rerender } = render(<FiredeskKilnWashRow shelf="Shelf 1" coated />);
    expect(screen.getByText("Shelf 1")).toBeInTheDocument();
    expect(screen.getByText("Coated")).toBeInTheDocument();
    rerender(<FiredeskKilnWashRow shelf="Shelf 3" coated={false} />);
    expect(screen.getByText("Shelf 3")).toBeInTheDocument();
    expect(screen.getByText("Not coated")).toBeInTheDocument();
  });
  it("FiredeskStiltRow says Set or Not set", () => {
    const { rerender } = render(<FiredeskStiltRow stilt="Tri stilt" set />);
    expect(screen.getByText("Tri stilt")).toBeInTheDocument();
    expect(screen.getByText("Set")).toBeInTheDocument();
    rerender(<FiredeskStiltRow stilt="Pin stilt" set={false} />);
    expect(screen.getByText("Pin stilt")).toBeInTheDocument();
    expect(screen.getByText("Not set")).toBeInTheDocument();
  });
  it("FiredeskShelfPackRow says Packed or Not packed", () => {
    const { rerender } = render(<FiredeskShelfPackRow level="Level 2" packed />);
    expect(screen.getByText("Level 2")).toBeInTheDocument();
    expect(screen.getByText("Packed")).toBeInTheDocument();
    rerender(<FiredeskShelfPackRow level="Level 3" packed={false} />);
    expect(screen.getByText("Level 3")).toBeInTheDocument();
    expect(screen.getByText("Not packed")).toBeInTheDocument();
  });
  it("FiredeskRampRow says Programmed or Not programmed", () => {
    const { rerender } = render(<FiredeskRampRow program="Slow ramp" programmed />);
    expect(screen.getByText("Slow ramp")).toBeInTheDocument();
    expect(screen.getByText("Programmed")).toBeInTheDocument();
    rerender(<FiredeskRampRow program="Fast ramp" programmed={false} />);
    expect(screen.getByText("Fast ramp")).toBeInTheDocument();
    expect(screen.getByText("Not programmed")).toBeInTheDocument();
  });
  it("FiredeskVentRow says Closed or Open", () => {
    const { rerender } = render(<FiredeskVentRow vent="Top vent" closed />);
    expect(screen.getByText("Top vent")).toBeInTheDocument();
    expect(screen.getByText("Closed")).toBeInTheDocument();
    rerender(<FiredeskVentRow vent="Side vent" closed={false} />);
    expect(screen.getByText("Side vent")).toBeInTheDocument();
    expect(screen.getByText("Open")).toBeInTheDocument();
  });
  it("FiredeskPeepholeRow says Plugged or Not plugged", () => {
    const { rerender } = render(<FiredeskPeepholeRow plug="Plug upper" plugged />);
    expect(screen.getByText("Plug upper")).toBeInTheDocument();
    expect(screen.getByText("Plugged")).toBeInTheDocument();
    rerender(<FiredeskPeepholeRow plug="Plug lower" plugged={false} />);
    expect(screen.getByText("Plug lower")).toBeInTheDocument();
    expect(screen.getByText("Not plugged")).toBeInTheDocument();
  });
  it("FiredeskSoakRow says Held or Not held", () => {
    const { rerender } = render(<FiredeskSoakRow soak="Soak 20 min" held />);
    expect(screen.getByText("Soak 20 min")).toBeInTheDocument();
    expect(screen.getByText("Held")).toBeInTheDocument();
    rerender(<FiredeskSoakRow soak="Soak 40 min" held={false} />);
    expect(screen.getByText("Soak 40 min")).toBeInTheDocument();
    expect(screen.getByText("Not held")).toBeInTheDocument();
  });
  it("FiredeskCoolDownRow says Cooled or Not cooled", () => {
    const { rerender } = render(<FiredeskCoolDownRow kiln="Kiln 1" cooled />);
    expect(screen.getByText("Kiln 1")).toBeInTheDocument();
    expect(screen.getByText("Cooled")).toBeInTheDocument();
    rerender(<FiredeskCoolDownRow kiln="Kiln 2" cooled={false} />);
    expect(screen.getByText("Kiln 2")).toBeInTheDocument();
    expect(screen.getByText("Not cooled")).toBeInTheDocument();
  });
  it("FiredeskCrackCheckRow says Clear or Cracked", () => {
    const { rerender } = render(<FiredeskCrackCheckRow load="Load 7" clear />);
    expect(screen.getByText("Load 7")).toBeInTheDocument();
    expect(screen.getByText("Clear")).toBeInTheDocument();
    rerender(<FiredeskCrackCheckRow load="Load 8" clear={false} />);
    expect(screen.getByText("Load 8")).toBeInTheDocument();
    expect(screen.getByText("Cracked")).toBeInTheDocument();
  });
});
