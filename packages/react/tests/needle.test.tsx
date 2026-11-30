import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { NeedleDesignSizeRow, NeedleDepositRow, NeedleJewelleryGaugeRow, NeedleTouchUpWindowRow, NeedleArtistPickRow, NeedleStencilApprovalRow, NeedleSterilePackRow, NeedlePlacementRow, NeedleReferenceImageRow, NeedleWalkInQueueRow, NeedleHealingStageRow, NeedleSessionLengthRow } from "../src";

describe("needle rows", () => {
  it("NeedleDesignSizeRow says Confirmed or Not confirmed", () => {
    const { rerender } = render(<NeedleDesignSizeRow size="Forearm, 12 cm" confirmed />);
    expect(screen.getByText("Forearm, 12 cm")).toBeInTheDocument();
    expect(screen.getByText("Confirmed")).toBeInTheDocument();
    rerender(<NeedleDesignSizeRow size="Shoulder, 8 cm" confirmed={false} />);
    expect(screen.getByText("Shoulder, 8 cm")).toBeInTheDocument();
    expect(screen.getByText("Not confirmed")).toBeInTheDocument();
  });
  it("NeedleDepositRow says Paid or Not paid", () => {
    const { rerender } = render(<NeedleDepositRow amount="$80" paid />);
    expect(screen.getByText("$80")).toBeInTheDocument();
    expect(screen.getByText("Paid")).toBeInTheDocument();
    rerender(<NeedleDepositRow amount="$50" paid={false} />);
    expect(screen.getByText("$50")).toBeInTheDocument();
    expect(screen.getByText("Not paid")).toBeInTheDocument();
  });
  it("NeedleJewelleryGaugeRow says Fitted or Not fitted", () => {
    const { rerender } = render(<NeedleJewelleryGaugeRow gauge="16g titanium" fitted />);
    expect(screen.getByText("16g titanium")).toBeInTheDocument();
    expect(screen.getByText("Fitted")).toBeInTheDocument();
    rerender(<NeedleJewelleryGaugeRow gauge="14g steel" fitted={false} />);
    expect(screen.getByText("14g steel")).toBeInTheDocument();
    expect(screen.getByText("Not fitted")).toBeInTheDocument();
  });
  it("NeedleTouchUpWindowRow says Open or Closed", () => {
    const { rerender } = render(<NeedleTouchUpWindowRow window="4 to 8 weeks" isOpen />);
    expect(screen.getByText("4 to 8 weeks")).toBeInTheDocument();
    expect(screen.getByText("Open")).toBeInTheDocument();
    rerender(<NeedleTouchUpWindowRow window="Ended 2 Nov" isOpen={false} />);
    expect(screen.getByText("Ended 2 Nov")).toBeInTheDocument();
    expect(screen.getByText("Closed")).toBeInTheDocument();
  });
  it("NeedleArtistPickRow says Assigned or Not assigned", () => {
    const { rerender } = render(<NeedleArtistPickRow artist="Mira Solano" assigned />);
    expect(screen.getByText("Mira Solano")).toBeInTheDocument();
    expect(screen.getByText("Assigned")).toBeInTheDocument();
    rerender(<NeedleArtistPickRow artist="Any artist" assigned={false} />);
    expect(screen.getByText("Any artist")).toBeInTheDocument();
    expect(screen.getByText("Not assigned")).toBeInTheDocument();
  });
  it("NeedleStencilApprovalRow says Approved or Not approved", () => {
    const { rerender } = render(<NeedleStencilApprovalRow approved note="Koi, left arm" />);
    expect(screen.getByText("Koi, left arm")).toBeInTheDocument();
    expect(screen.getByText("Approved")).toBeInTheDocument();
    rerender(<NeedleStencilApprovalRow approved={false} />);
    expect(screen.getByText("Design stencil")).toBeInTheDocument();
    expect(screen.getByText("Not approved")).toBeInTheDocument();
  });
  it("NeedleSterilePackRow says Sealed or Opened", () => {
    const { rerender } = render(<NeedleSterilePackRow pack="Pack 0418" sealed />);
    expect(screen.getByText("Pack 0418")).toBeInTheDocument();
    expect(screen.getByText("Sealed")).toBeInTheDocument();
    rerender(<NeedleSterilePackRow pack="Pack 0419" sealed={false} />);
    expect(screen.getByText("Pack 0419")).toBeInTheDocument();
    expect(screen.getByText("Opened")).toBeInTheDocument();
  });
  it("NeedlePlacementRow says On file or Not on file", () => {
    const { rerender } = render(<NeedlePlacementRow area="Left forearm" onFile />);
    expect(screen.getByText("Left forearm")).toBeInTheDocument();
    expect(screen.getByText("On file")).toBeInTheDocument();
    rerender(<NeedlePlacementRow area="Upper back" onFile={false} />);
    expect(screen.getByText("Upper back")).toBeInTheDocument();
    expect(screen.getByText("Not on file")).toBeInTheDocument();
  });
  it("NeedleReferenceImageRow says Received or Not received", () => {
    const { rerender } = render(<NeedleReferenceImageRow received note="Koi sketch" />);
    expect(screen.getByText("Koi sketch")).toBeInTheDocument();
    expect(screen.getByText("Received")).toBeInTheDocument();
    rerender(<NeedleReferenceImageRow received={false} />);
    expect(screen.getByText("Reference")).toBeInTheDocument();
    expect(screen.getByText("Not received")).toBeInTheDocument();
  });
  it("NeedleWalkInQueueRow says Called or Waiting", () => {
    const { rerender } = render(<NeedleWalkInQueueRow place={3} called />);
    expect(screen.getByText("Place 3")).toBeInTheDocument();
    expect(screen.getByText("Called")).toBeInTheDocument();
    rerender(<NeedleWalkInQueueRow place={4} called={false} />);
    expect(screen.getByText("Place 4")).toBeInTheDocument();
    expect(screen.getByText("Waiting")).toBeInTheDocument();
  });
  it("NeedleHealingStageRow says the stage", () => {
    const { rerender } = render(<NeedleHealingStageRow stage="fresh" />);
    expect(screen.getByText("Fresh")).toBeInTheDocument();
    for (const [stage, word] of [["peeling", "Peeling"], ["settled", "Settled"], ["healed", "Healed"]] as const) {
      rerender(<NeedleHealingStageRow stage={stage} />);
      expect(screen.getByText(word)).toBeInTheDocument();
    }
  });
  it("NeedleSessionLengthRow shows hours", () => {
    const { rerender } = render(<NeedleSessionLengthRow hours={3} />);
    expect(screen.getByText("3 hours")).toBeInTheDocument();
    expect(screen.getByText("Booked")).toBeInTheDocument();
    rerender(<NeedleSessionLengthRow hours={1} />);
    expect(screen.getByText("1 hour")).toBeInTheDocument();
  });
});
