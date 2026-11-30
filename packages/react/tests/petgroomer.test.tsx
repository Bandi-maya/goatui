import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { PetgroomerVaccineProofRow, PetgroomerCoatMattingRow, PetgroomerNailClipRow, PetgroomerBathTubRow, PetgroomerDryerCageRow, PetgroomerCollarTagRow, PetgroomerBandanaRow, PetgroomerShampooBottleRow, PetgroomerClipperBladeRow, PetgroomerPickupTextRow, PetgroomerLeadHookRow, PetgroomerTreatJarRow } from "../src";

describe("petgroomer rows", () => {
  it("PetgroomerVaccineProofRow says Seen or Not seen", () => {
    const { rerender } = render(<PetgroomerVaccineProofRow vaccine="Record for the beagle" seen />);
    expect(screen.getByText("Record for the beagle")).toBeInTheDocument();
    expect(screen.getByText("Seen")).toBeInTheDocument();
    rerender(<PetgroomerVaccineProofRow vaccine="Record for the poodle" seen={false} />);
    expect(screen.getByText("Record for the poodle")).toBeInTheDocument();
    expect(screen.getByText("Not seen")).toBeInTheDocument();
  });
  it("PetgroomerCoatMattingRow says Checked or Not checked", () => {
    const { rerender } = render(<PetgroomerCoatMattingRow coat="Coat of the spaniel" checked />);
    expect(screen.getByText("Coat of the spaniel")).toBeInTheDocument();
    expect(screen.getByText("Checked")).toBeInTheDocument();
    rerender(<PetgroomerCoatMattingRow coat="Coat of the collie" checked={false} />);
    expect(screen.getByText("Coat of the collie")).toBeInTheDocument();
    expect(screen.getByText("Not checked")).toBeInTheDocument();
  });
  it("PetgroomerNailClipRow says Clipped or Not clipped", () => {
    const { rerender } = render(<PetgroomerNailClipRow nails="Nails of the terrier" clipped />);
    expect(screen.getByText("Nails of the terrier")).toBeInTheDocument();
    expect(screen.getByText("Clipped")).toBeInTheDocument();
    rerender(<PetgroomerNailClipRow nails="Nails of the lurcher" clipped={false} />);
    expect(screen.getByText("Nails of the lurcher")).toBeInTheDocument();
    expect(screen.getByText("Not clipped")).toBeInTheDocument();
  });
  it("PetgroomerBathTubRow says Free or In use", () => {
    const { rerender } = render(<PetgroomerBathTubRow tub="Tub by the window" free />);
    expect(screen.getByText("Tub by the window")).toBeInTheDocument();
    expect(screen.getByText("Free")).toBeInTheDocument();
    rerender(<PetgroomerBathTubRow tub="Tub by the wall" free={false} />);
    expect(screen.getByText("Tub by the wall")).toBeInTheDocument();
    expect(screen.getByText("In use")).toBeInTheDocument();
  });
  it("PetgroomerDryerCageRow says Running or Off", () => {
    const { rerender } = render(<PetgroomerDryerCageRow dryer="Dryer on cage three" running />);
    expect(screen.getByText("Dryer on cage three")).toBeInTheDocument();
    expect(screen.getByText("Running")).toBeInTheDocument();
    rerender(<PetgroomerDryerCageRow dryer="Dryer on cage four" running={false} />);
    expect(screen.getByText("Dryer on cage four")).toBeInTheDocument();
    expect(screen.getByText("Off")).toBeInTheDocument();
  });
  it("PetgroomerCollarTagRow says Tagged or Not tagged", () => {
    const { rerender } = render(<PetgroomerCollarTagRow collar="Collar for Biscuit" tagged />);
    expect(screen.getByText("Collar for Biscuit")).toBeInTheDocument();
    expect(screen.getByText("Tagged")).toBeInTheDocument();
    rerender(<PetgroomerCollarTagRow collar="Collar for Pepper" tagged={false} />);
    expect(screen.getByText("Collar for Pepper")).toBeInTheDocument();
    expect(screen.getByText("Not tagged")).toBeInTheDocument();
  });
  it("PetgroomerBandanaRow says Chosen or Not chosen", () => {
    const { rerender } = render(<PetgroomerBandanaRow bandana="Bandana for the pug" chosen />);
    expect(screen.getByText("Bandana for the pug")).toBeInTheDocument();
    expect(screen.getByText("Chosen")).toBeInTheDocument();
    rerender(<PetgroomerBandanaRow bandana="Bandana for the setter" chosen={false} />);
    expect(screen.getByText("Bandana for the setter")).toBeInTheDocument();
    expect(screen.getByText("Not chosen")).toBeInTheDocument();
  });
  it("PetgroomerShampooBottleRow says Filled or Empty", () => {
    const { rerender } = render(<PetgroomerShampooBottleRow shampoo="Oatmeal shampoo bottle" filled />);
    expect(screen.getByText("Oatmeal shampoo bottle")).toBeInTheDocument();
    expect(screen.getByText("Filled")).toBeInTheDocument();
    rerender(<PetgroomerShampooBottleRow shampoo="Tea tree shampoo bottle" filled={false} />);
    expect(screen.getByText("Tea tree shampoo bottle")).toBeInTheDocument();
    expect(screen.getByText("Empty")).toBeInTheDocument();
  });
  it("PetgroomerClipperBladeRow says Sharpened or Dull", () => {
    const { rerender } = render(<PetgroomerClipperBladeRow blade="Blade number ten" sharpened />);
    expect(screen.getByText("Blade number ten")).toBeInTheDocument();
    expect(screen.getByText("Sharpened")).toBeInTheDocument();
    rerender(<PetgroomerClipperBladeRow blade="Blade number four" sharpened={false} />);
    expect(screen.getByText("Blade number four")).toBeInTheDocument();
    expect(screen.getByText("Dull")).toBeInTheDocument();
  });
  it("PetgroomerPickupTextRow says Sent or Not sent", () => {
    const { rerender } = render(<PetgroomerPickupTextRow message="Text for the 3pm pickup" sent />);
    expect(screen.getByText("Text for the 3pm pickup")).toBeInTheDocument();
    expect(screen.getByText("Sent")).toBeInTheDocument();
    rerender(<PetgroomerPickupTextRow message="Text for the 4pm pickup" sent={false} />);
    expect(screen.getByText("Text for the 4pm pickup")).toBeInTheDocument();
    expect(screen.getByText("Not sent")).toBeInTheDocument();
  });
  it("PetgroomerLeadHookRow says Hung or Missing", () => {
    const { rerender } = render(<PetgroomerLeadHookRow hook="Hook by the front door" hung />);
    expect(screen.getByText("Hook by the front door")).toBeInTheDocument();
    expect(screen.getByText("Hung")).toBeInTheDocument();
    rerender(<PetgroomerLeadHookRow hook="Hook by the back door" hung={false} />);
    expect(screen.getByText("Hook by the back door")).toBeInTheDocument();
    expect(screen.getByText("Missing")).toBeInTheDocument();
  });
  it("PetgroomerTreatJarRow says Stocked or Low", () => {
    const { rerender } = render(<PetgroomerTreatJarRow treats="Jar of biscuits" stocked />);
    expect(screen.getByText("Jar of biscuits")).toBeInTheDocument();
    expect(screen.getByText("Stocked")).toBeInTheDocument();
    rerender(<PetgroomerTreatJarRow treats="Jar of chews" stocked={false} />);
    expect(screen.getByText("Jar of chews")).toBeInTheDocument();
    expect(screen.getByText("Low")).toBeInTheDocument();
  });
});
