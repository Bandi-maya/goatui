import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { ThrowroomClayBodyRow, ThrowroomClayWeightRow, ThrowroomWheelSlotRow, ThrowroomTrimmingRow, ThrowroomHandlePullRow, ThrowroomBisqueFireRow, ThrowroomGlazeChoiceRow, ThrowroomMakerMarkRow, ThrowroomWaxResistRow, ThrowroomReclaimBucketRow, ThrowroomApronRow, ThrowroomPickupShelfRow } from "../src";

describe("throwroom rows", () => {
  it("ThrowroomClayBodyRow says Wedged or Not wedged", () => {
    const { rerender } = render(<ThrowroomClayBodyRow clay="Stoneware" wedged />);
    expect(screen.getByText("Stoneware")).toBeInTheDocument();
    expect(screen.getByText("Wedged")).toBeInTheDocument();
    rerender(<ThrowroomClayBodyRow clay="Porcelain" wedged={false} />);
    expect(screen.getByText("Porcelain")).toBeInTheDocument();
    expect(screen.getByText("Not wedged")).toBeInTheDocument();
  });
  it("ThrowroomClayWeightRow says Weighed or Not weighed", () => {
    const { rerender } = render(<ThrowroomClayWeightRow weight="1 kg ball" weighed />);
    expect(screen.getByText("1 kg ball")).toBeInTheDocument();
    expect(screen.getByText("Weighed")).toBeInTheDocument();
    rerender(<ThrowroomClayWeightRow weight="500 g ball" weighed={false} />);
    expect(screen.getByText("500 g ball")).toBeInTheDocument();
    expect(screen.getByText("Not weighed")).toBeInTheDocument();
  });
  it("ThrowroomWheelSlotRow says Booked or Not booked", () => {
    const { rerender } = render(<ThrowroomWheelSlotRow slot="Wheel 3, 10:00" booked />);
    expect(screen.getByText("Wheel 3, 10:00")).toBeInTheDocument();
    expect(screen.getByText("Booked")).toBeInTheDocument();
    rerender(<ThrowroomWheelSlotRow slot="Wheel 5, 14:00" booked={false} />);
    expect(screen.getByText("Wheel 5, 14:00")).toBeInTheDocument();
    expect(screen.getByText("Not booked")).toBeInTheDocument();
  });
  it("ThrowroomTrimmingRow says Trimmed or Not trimmed", () => {
    const { rerender } = render(<ThrowroomTrimmingRow piece="Tall mug" trimmed />);
    expect(screen.getByText("Tall mug")).toBeInTheDocument();
    expect(screen.getByText("Trimmed")).toBeInTheDocument();
    rerender(<ThrowroomTrimmingRow piece="Small bowl" trimmed={false} />);
    expect(screen.getByText("Small bowl")).toBeInTheDocument();
    expect(screen.getByText("Not trimmed")).toBeInTheDocument();
  });
  it("ThrowroomHandlePullRow says Pulled or Not pulled", () => {
    const { rerender } = render(<ThrowroomHandlePullRow handle="Loop handle" pulled />);
    expect(screen.getByText("Loop handle")).toBeInTheDocument();
    expect(screen.getByText("Pulled")).toBeInTheDocument();
    rerender(<ThrowroomHandlePullRow handle="Strap handle" pulled={false} />);
    expect(screen.getByText("Strap handle")).toBeInTheDocument();
    expect(screen.getByText("Not pulled")).toBeInTheDocument();
  });
  it("ThrowroomBisqueFireRow says Loaded or Not loaded", () => {
    const { rerender } = render(<ThrowroomBisqueFireRow load="Bisque load 12" loaded />);
    expect(screen.getByText("Bisque load 12")).toBeInTheDocument();
    expect(screen.getByText("Loaded")).toBeInTheDocument();
    rerender(<ThrowroomBisqueFireRow load="Bisque load 13" loaded={false} />);
    expect(screen.getByText("Bisque load 13")).toBeInTheDocument();
    expect(screen.getByText("Not loaded")).toBeInTheDocument();
  });
  it("ThrowroomGlazeChoiceRow says Glazed or Not glazed", () => {
    const { rerender } = render(<ThrowroomGlazeChoiceRow glaze="Celadon" glazed />);
    expect(screen.getByText("Celadon")).toBeInTheDocument();
    expect(screen.getByText("Glazed")).toBeInTheDocument();
    rerender(<ThrowroomGlazeChoiceRow glaze="Tenmoku" glazed={false} />);
    expect(screen.getByText("Tenmoku")).toBeInTheDocument();
    expect(screen.getByText("Not glazed")).toBeInTheDocument();
  });
  it("ThrowroomMakerMarkRow says Stamped or Not stamped", () => {
    const { rerender } = render(<ThrowroomMakerMarkRow mark="Round seal" stamped />);
    expect(screen.getByText("Round seal")).toBeInTheDocument();
    expect(screen.getByText("Stamped")).toBeInTheDocument();
    rerender(<ThrowroomMakerMarkRow mark="Square seal" stamped={false} />);
    expect(screen.getByText("Square seal")).toBeInTheDocument();
    expect(screen.getByText("Not stamped")).toBeInTheDocument();
  });
  it("ThrowroomWaxResistRow says Applied or Not applied", () => {
    const { rerender } = render(<ThrowroomWaxResistRow foot="Mug foot" applied />);
    expect(screen.getByText("Mug foot")).toBeInTheDocument();
    expect(screen.getByText("Applied")).toBeInTheDocument();
    rerender(<ThrowroomWaxResistRow foot="Plate foot" applied={false} />);
    expect(screen.getByText("Plate foot")).toBeInTheDocument();
    expect(screen.getByText("Not applied")).toBeInTheDocument();
  });
  it("ThrowroomReclaimBucketRow says Emptied or Not emptied", () => {
    const { rerender } = render(<ThrowroomReclaimBucketRow bucket="Bucket A" emptied />);
    expect(screen.getByText("Bucket A")).toBeInTheDocument();
    expect(screen.getByText("Emptied")).toBeInTheDocument();
    rerender(<ThrowroomReclaimBucketRow bucket="Bucket B" emptied={false} />);
    expect(screen.getByText("Bucket B")).toBeInTheDocument();
    expect(screen.getByText("Not emptied")).toBeInTheDocument();
  });
  it("ThrowroomApronRow says Returned or Not returned", () => {
    const { rerender } = render(<ThrowroomApronRow apron="Apron 7" returned />);
    expect(screen.getByText("Apron 7")).toBeInTheDocument();
    expect(screen.getByText("Returned")).toBeInTheDocument();
    rerender(<ThrowroomApronRow apron="Apron 11" returned={false} />);
    expect(screen.getByText("Apron 11")).toBeInTheDocument();
    expect(screen.getByText("Not returned")).toBeInTheDocument();
  });
  it("ThrowroomPickupShelfRow says Collected or Not collected", () => {
    const { rerender } = render(<ThrowroomPickupShelfRow shelf="Shelf C2" collected />);
    expect(screen.getByText("Shelf C2")).toBeInTheDocument();
    expect(screen.getByText("Collected")).toBeInTheDocument();
    rerender(<ThrowroomPickupShelfRow shelf="Shelf D4" collected={false} />);
    expect(screen.getByText("Shelf D4")).toBeInTheDocument();
    expect(screen.getByText("Not collected")).toBeInTheDocument();
  });
});
