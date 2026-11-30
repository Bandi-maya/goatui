import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { BeautysalonPolishWallRow, BeautysalonPatchTestRow, BeautysalonLampBulbRow, BeautysalonTowelStackRow, BeautysalonFootbathLinerRow, BeautysalonAcetoneBottleRow, BeautysalonTreatmentChairRow, BeautysalonRetailShelfRow, BeautysalonTipJarRow, BeautysalonRebookCardRow, BeautysalonDiffuserRow, BeautysalonPhoneDivertRow } from "../src";

describe("beautysalon rows", () => {
  it("BeautysalonPolishWallRow says Restocked or Low", () => {
    const { rerender } = render(<BeautysalonPolishWallRow polish="Shelf of red shades" restocked />);
    expect(screen.getByText("Shelf of red shades")).toBeInTheDocument();
    expect(screen.getByText("Restocked")).toBeInTheDocument();
    rerender(<BeautysalonPolishWallRow polish="Shelf of nude shades" restocked={false} />);
    expect(screen.getByText("Shelf of nude shades")).toBeInTheDocument();
    expect(screen.getByText("Low")).toBeInTheDocument();
  });
  it("BeautysalonPatchTestRow says Done or Due", () => {
    const { rerender } = render(<BeautysalonPatchTestRow patch="Test for the new client" done />);
    expect(screen.getByText("Test for the new client")).toBeInTheDocument();
    expect(screen.getByText("Done")).toBeInTheDocument();
    rerender(<BeautysalonPatchTestRow patch="Test for the gel client" done={false} />);
    expect(screen.getByText("Test for the gel client")).toBeInTheDocument();
    expect(screen.getByText("Due")).toBeInTheDocument();
  });
  it("BeautysalonLampBulbRow says Working or Failed", () => {
    const { rerender } = render(<BeautysalonLampBulbRow bulb="Bulb in station one" working />);
    expect(screen.getByText("Bulb in station one")).toBeInTheDocument();
    expect(screen.getByText("Working")).toBeInTheDocument();
    rerender(<BeautysalonLampBulbRow bulb="Bulb in station two" working={false} />);
    expect(screen.getByText("Bulb in station two")).toBeInTheDocument();
    expect(screen.getByText("Failed")).toBeInTheDocument();
  });
  it("BeautysalonTowelStackRow says Folded or Not folded", () => {
    const { rerender } = render(<BeautysalonTowelStackRow towels="Towels from the morning wash" folded />);
    expect(screen.getByText("Towels from the morning wash")).toBeInTheDocument();
    expect(screen.getByText("Folded")).toBeInTheDocument();
    rerender(<BeautysalonTowelStackRow towels="Towels from the evening wash" folded={false} />);
    expect(screen.getByText("Towels from the evening wash")).toBeInTheDocument();
    expect(screen.getByText("Not folded")).toBeInTheDocument();
  });
  it("BeautysalonFootbathLinerRow says Fresh or Used", () => {
    const { rerender } = render(<BeautysalonFootbathLinerRow liner="Liner at the first chair" fresh />);
    expect(screen.getByText("Liner at the first chair")).toBeInTheDocument();
    expect(screen.getByText("Fresh")).toBeInTheDocument();
    rerender(<BeautysalonFootbathLinerRow liner="Liner at the second chair" fresh={false} />);
    expect(screen.getByText("Liner at the second chair")).toBeInTheDocument();
    expect(screen.getByText("Used")).toBeInTheDocument();
  });
  it("BeautysalonAcetoneBottleRow says Filled or Empty", () => {
    const { rerender } = render(<BeautysalonAcetoneBottleRow acetone="Bottle by the till" filled />);
    expect(screen.getByText("Bottle by the till")).toBeInTheDocument();
    expect(screen.getByText("Filled")).toBeInTheDocument();
    rerender(<BeautysalonAcetoneBottleRow acetone="Bottle at the back bench" filled={false} />);
    expect(screen.getByText("Bottle at the back bench")).toBeInTheDocument();
    expect(screen.getByText("Empty")).toBeInTheDocument();
  });
  it("BeautysalonTreatmentChairRow says Wiped or Not wiped", () => {
    const { rerender } = render(<BeautysalonTreatmentChairRow chair="Chair by the window" wiped />);
    expect(screen.getByText("Chair by the window")).toBeInTheDocument();
    expect(screen.getByText("Wiped")).toBeInTheDocument();
    rerender(<BeautysalonTreatmentChairRow chair="Chair by the door" wiped={false} />);
    expect(screen.getByText("Chair by the door")).toBeInTheDocument();
    expect(screen.getByText("Not wiped")).toBeInTheDocument();
  });
  it("BeautysalonRetailShelfRow says Tidied or Not tidied", () => {
    const { rerender } = render(<BeautysalonRetailShelfRow retail="Shelf of hand creams" tidied />);
    expect(screen.getByText("Shelf of hand creams")).toBeInTheDocument();
    expect(screen.getByText("Tidied")).toBeInTheDocument();
    rerender(<BeautysalonRetailShelfRow retail="Shelf of cuticle oils" tidied={false} />);
    expect(screen.getByText("Shelf of cuticle oils")).toBeInTheDocument();
    expect(screen.getByText("Not tidied")).toBeInTheDocument();
  });
  it("BeautysalonTipJarRow says Emptied or Not emptied", () => {
    const { rerender } = render(<BeautysalonTipJarRow jar="Jar on the front desk" emptied />);
    expect(screen.getByText("Jar on the front desk")).toBeInTheDocument();
    expect(screen.getByText("Emptied")).toBeInTheDocument();
    rerender(<BeautysalonTipJarRow jar="Jar on the back desk" emptied={false} />);
    expect(screen.getByText("Jar on the back desk")).toBeInTheDocument();
    expect(screen.getByText("Not emptied")).toBeInTheDocument();
  });
  it("BeautysalonRebookCardRow says Printed or Not printed", () => {
    const { rerender } = render(<BeautysalonRebookCardRow card="Card for the Friday client" printed />);
    expect(screen.getByText("Card for the Friday client")).toBeInTheDocument();
    expect(screen.getByText("Printed")).toBeInTheDocument();
    rerender(<BeautysalonRebookCardRow card="Card for the Saturday client" printed={false} />);
    expect(screen.getByText("Card for the Saturday client")).toBeInTheDocument();
    expect(screen.getByText("Not printed")).toBeInTheDocument();
  });
  it("BeautysalonDiffuserRow says Running or Off", () => {
    const { rerender } = render(<BeautysalonDiffuserRow diffuser="Diffuser in the lobby" running />);
    expect(screen.getByText("Diffuser in the lobby")).toBeInTheDocument();
    expect(screen.getByText("Running")).toBeInTheDocument();
    rerender(<BeautysalonDiffuserRow diffuser="Diffuser in the quiet room" running={false} />);
    expect(screen.getByText("Diffuser in the quiet room")).toBeInTheDocument();
    expect(screen.getByText("Off")).toBeInTheDocument();
  });
  it("BeautysalonPhoneDivertRow says Diverted or Not diverted", () => {
    const { rerender } = render(<BeautysalonPhoneDivertRow phone="Divert for the lunch hour" diverted />);
    expect(screen.getByText("Divert for the lunch hour")).toBeInTheDocument();
    expect(screen.getByText("Diverted")).toBeInTheDocument();
    rerender(<BeautysalonPhoneDivertRow phone="Divert for the late evening" diverted={false} />);
    expect(screen.getByText("Divert for the late evening")).toBeInTheDocument();
    expect(screen.getByText("Not diverted")).toBeInTheDocument();
  });
});
