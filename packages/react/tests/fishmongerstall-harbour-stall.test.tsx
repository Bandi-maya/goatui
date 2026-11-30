import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { FishmongerstallIceBedBuiltRow } from "../src/components/fishmongerstall-ice-bed-built-row";
import { FishmongerstallWhitefishLaidOutRow } from "../src/components/fishmongerstall-whitefish-laid-out-row";
import { FishmongerstallCrabsBandedRow } from "../src/components/fishmongerstall-crabs-banded-row";
import { FishmongerstallOystersCoveredRow } from "../src/components/fishmongerstall-oysters-covered-row";
import { FishmongerstallMusselsSortedRow } from "../src/components/fishmongerstall-mussels-sorted-row";
import { FishmongerstallFilletKnivesSharpenedRow } from "../src/components/fishmongerstall-fillet-knives-sharpened-row";
import { FishmongerstallDrainPlugsCheckedRow } from "../src/components/fishmongerstall-drain-plugs-checked-row";
import { FishmongerstallGlovesLaidOutRow } from "../src/components/fishmongerstall-gloves-laid-out-row";
import { FishmongerstallSmokedSidesHungRow } from "../src/components/fishmongerstall-smoked-sides-hung-row";
import { FishmongerstallOffcutsBinnedRow } from "../src/components/fishmongerstall-offcuts-binned-row";
import { FishmongerstallLandedBoatNamedRow } from "../src/components/fishmongerstall-landed-boat-named-row";
import { FishmongerstallHoseCoiledRow } from "../src/components/fishmongerstall-hose-coiled-row";

describe("windscreen repair workshop desk", () => {
  it("FishmongerstallIceBedBuiltRow", () => {
    const { rerender } = render(<FishmongerstallIceBedBuiltRow />);
    expect(screen.getByText("Not built")).toBeTruthy();
    rerender(<FishmongerstallIceBedBuiltRow built />);
    expect(screen.getByText("Built")).toBeTruthy();
  });
  it("FishmongerstallWhitefishLaidOutRow", () => {
    const { rerender } = render(<FishmongerstallWhitefishLaidOutRow />);
    expect(screen.getByText("Not laid out")).toBeTruthy();
    rerender(<FishmongerstallWhitefishLaidOutRow laid />);
    expect(screen.getByText("Laid out")).toBeTruthy();
  });
  it("FishmongerstallCrabsBandedRow", () => {
    const { rerender } = render(<FishmongerstallCrabsBandedRow />);
    expect(screen.getByText("Not banded")).toBeTruthy();
    rerender(<FishmongerstallCrabsBandedRow banded />);
    expect(screen.getByText("Banded")).toBeTruthy();
  });
  it("FishmongerstallOystersCoveredRow", () => {
    const { rerender } = render(<FishmongerstallOystersCoveredRow />);
    expect(screen.getByText("Not covered")).toBeTruthy();
    rerender(<FishmongerstallOystersCoveredRow covered />);
    expect(screen.getByText("Covered")).toBeTruthy();
  });
  it("FishmongerstallMusselsSortedRow", () => {
    const { rerender } = render(<FishmongerstallMusselsSortedRow />);
    expect(screen.getByText("Not sorted")).toBeTruthy();
    rerender(<FishmongerstallMusselsSortedRow sorted />);
    expect(screen.getByText("Sorted")).toBeTruthy();
  });
  it("FishmongerstallFilletKnivesSharpenedRow", () => {
    const { rerender } = render(<FishmongerstallFilletKnivesSharpenedRow />);
    expect(screen.getByText("Not sharpened")).toBeTruthy();
    rerender(<FishmongerstallFilletKnivesSharpenedRow sharpened />);
    expect(screen.getByText("Sharpened")).toBeTruthy();
  });
  it("FishmongerstallDrainPlugsCheckedRow", () => {
    const { rerender } = render(<FishmongerstallDrainPlugsCheckedRow />);
    expect(screen.getByText("Not checked")).toBeTruthy();
    rerender(<FishmongerstallDrainPlugsCheckedRow checked />);
    expect(screen.getByText("Checked")).toBeTruthy();
  });
  it("FishmongerstallGlovesLaidOutRow", () => {
    const { rerender } = render(<FishmongerstallGlovesLaidOutRow />);
    expect(screen.getByText("Not laid out")).toBeTruthy();
    rerender(<FishmongerstallGlovesLaidOutRow laid />);
    expect(screen.getByText("Laid out")).toBeTruthy();
  });
  it("FishmongerstallSmokedSidesHungRow", () => {
    const { rerender } = render(<FishmongerstallSmokedSidesHungRow />);
    expect(screen.getByText("Not hung")).toBeTruthy();
    rerender(<FishmongerstallSmokedSidesHungRow hung />);
    expect(screen.getByText("Hung")).toBeTruthy();
  });
  it("FishmongerstallOffcutsBinnedRow", () => {
    const { rerender } = render(<FishmongerstallOffcutsBinnedRow />);
    expect(screen.getByText("Not binned")).toBeTruthy();
    rerender(<FishmongerstallOffcutsBinnedRow binned />);
    expect(screen.getByText("Binned")).toBeTruthy();
  });
  it("FishmongerstallLandedBoatNamedRow", () => {
    const { rerender } = render(<FishmongerstallLandedBoatNamedRow />);
    expect(screen.getByText("Not named")).toBeTruthy();
    rerender(<FishmongerstallLandedBoatNamedRow named />);
    expect(screen.getByText("Named")).toBeTruthy();
  });
  it("FishmongerstallHoseCoiledRow", () => {
    const { rerender } = render(<FishmongerstallHoseCoiledRow />);
    expect(screen.getByText("Not coiled")).toBeTruthy();
    rerender(<FishmongerstallHoseCoiledRow coiled />);
    expect(screen.getByText("Coiled")).toBeTruthy();
  });
});
