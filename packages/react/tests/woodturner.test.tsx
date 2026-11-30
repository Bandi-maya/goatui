import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { WoodturnerChuckKeyRow, WoodturnerChiselRackRow, WoodturnerDustExtractorRow, WoodturnerFaceShieldRow, WoodturnerLatheBeltRow, WoodturnerTailstockRow, WoodturnerOilTinRow, WoodturnerMoistureTagRow, WoodturnerShavingBinRow, WoodturnerBandsawBladeRow, WoodturnerBowlGalleryRow, WoodturnerCommissionBoardRow } from "../src";

describe("woodturner rows", () => {
  it("WoodturnerChuckKeyRow says Returned or Missing", () => {
    const { rerender } = render(<WoodturnerChuckKeyRow chuckKey="Key for lathe one" returned />);
    expect(screen.getByText("Key for lathe one")).toBeInTheDocument();
    expect(screen.getByText("Returned")).toBeInTheDocument();
    rerender(<WoodturnerChuckKeyRow chuckKey="Key for lathe two" returned={false} />);
    expect(screen.getByText("Key for lathe two")).toBeInTheDocument();
    expect(screen.getByText("Missing")).toBeInTheDocument();
  });
  it("WoodturnerChiselRackRow says Hung or Missing", () => {
    const { rerender } = render(<WoodturnerChiselRackRow chisels="Gouges on the left wall" hung />);
    expect(screen.getByText("Gouges on the left wall")).toBeInTheDocument();
    expect(screen.getByText("Hung")).toBeInTheDocument();
    rerender(<WoodturnerChiselRackRow chisels="Gouges on the right wall" hung={false} />);
    expect(screen.getByText("Gouges on the right wall")).toBeInTheDocument();
    expect(screen.getByText("Missing")).toBeInTheDocument();
  });
  it("WoodturnerDustExtractorRow says Emptied or Full", () => {
    const { rerender } = render(<WoodturnerDustExtractorRow extractor="Extractor at lathe one" emptied />);
    expect(screen.getByText("Extractor at lathe one")).toBeInTheDocument();
    expect(screen.getByText("Emptied")).toBeInTheDocument();
    rerender(<WoodturnerDustExtractorRow extractor="Extractor at lathe two" emptied={false} />);
    expect(screen.getByText("Extractor at lathe two")).toBeInTheDocument();
    expect(screen.getByText("Full")).toBeInTheDocument();
  });
  it("WoodturnerFaceShieldRow says Cleaned or Not cleaned", () => {
    const { rerender } = render(<WoodturnerFaceShieldRow shield="Shield on the first hook" cleaned />);
    expect(screen.getByText("Shield on the first hook")).toBeInTheDocument();
    expect(screen.getByText("Cleaned")).toBeInTheDocument();
    rerender(<WoodturnerFaceShieldRow shield="Shield on the second hook" cleaned={false} />);
    expect(screen.getByText("Shield on the second hook")).toBeInTheDocument();
    expect(screen.getByText("Not cleaned")).toBeInTheDocument();
  });
  it("WoodturnerLatheBeltRow says Tight or Loose", () => {
    const { rerender } = render(<WoodturnerLatheBeltRow belt="Belt on the large lathe" tight />);
    expect(screen.getByText("Belt on the large lathe")).toBeInTheDocument();
    expect(screen.getByText("Tight")).toBeInTheDocument();
    rerender(<WoodturnerLatheBeltRow belt="Belt on the mini lathe" tight={false} />);
    expect(screen.getByText("Belt on the mini lathe")).toBeInTheDocument();
    expect(screen.getByText("Loose")).toBeInTheDocument();
  });
  it("WoodturnerTailstockRow says Locked or Unlocked", () => {
    const { rerender } = render(<WoodturnerTailstockRow tailstock="Tailstock of lathe three" locked />);
    expect(screen.getByText("Tailstock of lathe three")).toBeInTheDocument();
    expect(screen.getByText("Locked")).toBeInTheDocument();
    rerender(<WoodturnerTailstockRow tailstock="Tailstock of lathe four" locked={false} />);
    expect(screen.getByText("Tailstock of lathe four")).toBeInTheDocument();
    expect(screen.getByText("Unlocked")).toBeInTheDocument();
  });
  it("WoodturnerOilTinRow says Stocked or Short", () => {
    const { rerender } = render(<WoodturnerOilTinRow oil="Tin of Danish oil" stocked />);
    expect(screen.getByText("Tin of Danish oil")).toBeInTheDocument();
    expect(screen.getByText("Stocked")).toBeInTheDocument();
    rerender(<WoodturnerOilTinRow oil="Tin of tung oil" stocked={false} />);
    expect(screen.getByText("Tin of tung oil")).toBeInTheDocument();
    expect(screen.getByText("Short")).toBeInTheDocument();
  });
  it("WoodturnerMoistureTagRow says Marked or Not marked", () => {
    const { rerender } = render(<WoodturnerMoistureTagRow tag="Tag on the cherry blank" marked />);
    expect(screen.getByText("Tag on the cherry blank")).toBeInTheDocument();
    expect(screen.getByText("Marked")).toBeInTheDocument();
    rerender(<WoodturnerMoistureTagRow tag="Tag on the walnut blank" marked={false} />);
    expect(screen.getByText("Tag on the walnut blank")).toBeInTheDocument();
    expect(screen.getByText("Not marked")).toBeInTheDocument();
  });
  it("WoodturnerShavingBinRow says Emptied or Not emptied", () => {
    const { rerender } = render(<WoodturnerShavingBinRow shavings="Bin by the door" emptied />);
    expect(screen.getByText("Bin by the door")).toBeInTheDocument();
    expect(screen.getByText("Emptied")).toBeInTheDocument();
    rerender(<WoodturnerShavingBinRow shavings="Bin by the window" emptied={false} />);
    expect(screen.getByText("Bin by the window")).toBeInTheDocument();
    expect(screen.getByText("Not emptied")).toBeInTheDocument();
  });
  it("WoodturnerBandsawBladeRow says Fitted or Worn", () => {
    const { rerender } = render(<WoodturnerBandsawBladeRow blade="Blade on the big saw" fitted />);
    expect(screen.getByText("Blade on the big saw")).toBeInTheDocument();
    expect(screen.getByText("Fitted")).toBeInTheDocument();
    rerender(<WoodturnerBandsawBladeRow blade="Blade on the small saw" fitted={false} />);
    expect(screen.getByText("Blade on the small saw")).toBeInTheDocument();
    expect(screen.getByText("Worn")).toBeInTheDocument();
  });
  it("WoodturnerBowlGalleryRow says Displayed or Not displayed", () => {
    const { rerender } = render(<WoodturnerBowlGalleryRow gallery="Shelf of beech bowls" displayed />);
    expect(screen.getByText("Shelf of beech bowls")).toBeInTheDocument();
    expect(screen.getByText("Displayed")).toBeInTheDocument();
    rerender(<WoodturnerBowlGalleryRow gallery="Shelf of maple bowls" displayed={false} />);
    expect(screen.getByText("Shelf of maple bowls")).toBeInTheDocument();
    expect(screen.getByText("Not displayed")).toBeInTheDocument();
  });
  it("WoodturnerCommissionBoardRow says Updated or Out of date", () => {
    const { rerender } = render(<WoodturnerCommissionBoardRow commissions="Board by the desk" updated />);
    expect(screen.getByText("Board by the desk")).toBeInTheDocument();
    expect(screen.getByText("Updated")).toBeInTheDocument();
    rerender(<WoodturnerCommissionBoardRow commissions="Board by the exit" updated={false} />);
    expect(screen.getByText("Board by the exit")).toBeInTheDocument();
    expect(screen.getByText("Out of date")).toBeInTheDocument();
  });
});
