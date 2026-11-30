import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { BrineWetsuitSizeRow, BrineBoardLengthRow, BrineLeashCheckRow, BrineWaxRow, BrineRashVestRow, BrineSunscreenRow, BrineRipFlagRow, BrineWarmupRow, BrineTowelHookRow, BrineOutdoorShowerRow, BrineStanceNoteRow, BrineLostPropertyRow } from "../src";

describe("brine rows", () => {
  it("BrineWetsuitSizeRow says Fitted or Not fitted", () => {
    const { rerender } = render(<BrineWetsuitSizeRow wetsuit="Medium short" fitted />);
    expect(screen.getByText("Medium short")).toBeInTheDocument();
    expect(screen.getByText("Fitted")).toBeInTheDocument();
    rerender(<BrineWetsuitSizeRow wetsuit="Large tall" fitted={false} />);
    expect(screen.getByText("Large tall")).toBeInTheDocument();
    expect(screen.getByText("Not fitted")).toBeInTheDocument();
  });
  it("BrineBoardLengthRow says Assigned or Not assigned", () => {
    const { rerender } = render(<BrineBoardLengthRow board="Foam 8 ft" assigned />);
    expect(screen.getByText("Foam 8 ft")).toBeInTheDocument();
    expect(screen.getByText("Assigned")).toBeInTheDocument();
    rerender(<BrineBoardLengthRow board="Foam 7 ft" assigned={false} />);
    expect(screen.getByText("Foam 7 ft")).toBeInTheDocument();
    expect(screen.getByText("Not assigned")).toBeInTheDocument();
  });
  it("BrineLeashCheckRow says Checked or Not checked", () => {
    const { rerender } = render(<BrineLeashCheckRow leash="Ankle leash A" checked />);
    expect(screen.getByText("Ankle leash A")).toBeInTheDocument();
    expect(screen.getByText("Checked")).toBeInTheDocument();
    rerender(<BrineLeashCheckRow leash="Ankle leash B" checked={false} />);
    expect(screen.getByText("Ankle leash B")).toBeInTheDocument();
    expect(screen.getByText("Not checked")).toBeInTheDocument();
  });
  it("BrineWaxRow says Waxed or Not waxed", () => {
    const { rerender } = render(<BrineWaxRow wax="Cool water wax" waxed />);
    expect(screen.getByText("Cool water wax")).toBeInTheDocument();
    expect(screen.getByText("Waxed")).toBeInTheDocument();
    rerender(<BrineWaxRow wax="Warm water wax" waxed={false} />);
    expect(screen.getByText("Warm water wax")).toBeInTheDocument();
    expect(screen.getByText("Not waxed")).toBeInTheDocument();
  });
  it("BrineRashVestRow says Issued or Not issued", () => {
    const { rerender } = render(<BrineRashVestRow vest="Vest size 10" issued />);
    expect(screen.getByText("Vest size 10")).toBeInTheDocument();
    expect(screen.getByText("Issued")).toBeInTheDocument();
    rerender(<BrineRashVestRow vest="Vest size 12" issued={false} />);
    expect(screen.getByText("Vest size 12")).toBeInTheDocument();
    expect(screen.getByText("Not issued")).toBeInTheDocument();
  });
  it("BrineSunscreenRow says Applied or Not applied", () => {
    const { rerender } = render(<BrineSunscreenRow sunscreen="Zinc stick" applied />);
    expect(screen.getByText("Zinc stick")).toBeInTheDocument();
    expect(screen.getByText("Applied")).toBeInTheDocument();
    rerender(<BrineSunscreenRow sunscreen="Face cream" applied={false} />);
    expect(screen.getByText("Face cream")).toBeInTheDocument();
    expect(screen.getByText("Not applied")).toBeInTheDocument();
  });
  it("BrineRipFlagRow says Raised or Not raised", () => {
    const { rerender } = render(<BrineRipFlagRow flag="Red and yellow flags" raised />);
    expect(screen.getByText("Red and yellow flags")).toBeInTheDocument();
    expect(screen.getByText("Raised")).toBeInTheDocument();
    rerender(<BrineRipFlagRow flag="Black flag" raised={false} />);
    expect(screen.getByText("Black flag")).toBeInTheDocument();
    expect(screen.getByText("Not raised")).toBeInTheDocument();
  });
  it("BrineWarmupRow says Done or Not done", () => {
    const { rerender } = render(<BrineWarmupRow warmup="Beach stretches" done />);
    expect(screen.getByText("Beach stretches")).toBeInTheDocument();
    expect(screen.getByText("Done")).toBeInTheDocument();
    rerender(<BrineWarmupRow warmup="Paddle drill" done={false} />);
    expect(screen.getByText("Paddle drill")).toBeInTheDocument();
    expect(screen.getByText("Not done")).toBeInTheDocument();
  });
  it("BrineTowelHookRow says Hung or Not hung", () => {
    const { rerender } = render(<BrineTowelHookRow towel="Hook 4" hung />);
    expect(screen.getByText("Hook 4")).toBeInTheDocument();
    expect(screen.getByText("Hung")).toBeInTheDocument();
    rerender(<BrineTowelHookRow towel="Hook 9" hung={false} />);
    expect(screen.getByText("Hook 9")).toBeInTheDocument();
    expect(screen.getByText("Not hung")).toBeInTheDocument();
  });
  it("BrineOutdoorShowerRow says Rinsed or Not rinsed", () => {
    const { rerender } = render(<BrineOutdoorShowerRow shower="Outdoor shower 1" rinsed />);
    expect(screen.getByText("Outdoor shower 1")).toBeInTheDocument();
    expect(screen.getByText("Rinsed")).toBeInTheDocument();
    rerender(<BrineOutdoorShowerRow shower="Outdoor shower 2" rinsed={false} />);
    expect(screen.getByText("Outdoor shower 2")).toBeInTheDocument();
    expect(screen.getByText("Not rinsed")).toBeInTheDocument();
  });
  it("BrineStanceNoteRow says Noted or Not noted", () => {
    const { rerender } = render(<BrineStanceNoteRow stance="Regular stance" noted />);
    expect(screen.getByText("Regular stance")).toBeInTheDocument();
    expect(screen.getByText("Noted")).toBeInTheDocument();
    rerender(<BrineStanceNoteRow stance="Goofy stance" noted={false} />);
    expect(screen.getByText("Goofy stance")).toBeInTheDocument();
    expect(screen.getByText("Not noted")).toBeInTheDocument();
  });
  it("BrineLostPropertyRow says Found or Unclaimed", () => {
    const { rerender } = render(<BrineLostPropertyRow item="Blue water bottle" found />);
    expect(screen.getByText("Blue water bottle")).toBeInTheDocument();
    expect(screen.getByText("Found")).toBeInTheDocument();
    rerender(<BrineLostPropertyRow item="Green sandals" found={false} />);
    expect(screen.getByText("Green sandals")).toBeInTheDocument();
    expect(screen.getByText("Unclaimed")).toBeInTheDocument();
  });
});
