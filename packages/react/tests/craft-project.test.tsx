import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { MaterialHaveNeedRow, StepPhotoCard, ToolNeededChip, DryingCountdownRow, DifficultyTimeChips, MeasurementNoteRow, ProjectStageStepper, PatternDownloadRow, SupplyLinkRow, FinishedProjectTile, SlipAndFixNoteRow, ProjectWorkLogRow } from "../src";

describe("MaterialHaveNeedRow", () => {
  it("says how many to buy", () => {
    const { rerender } = render(<MaterialHaveNeedRow item="Pine boards" have={2} need={5} unit="pcs" />);
    expect(screen.getByText("Have 2, need 5 pcs")).toBeInTheDocument();
    expect(screen.getByText("Buy 3")).toBeInTheDocument();
    rerender(<MaterialHaveNeedRow item="Pine boards" have={6} need={5} />);
    expect(screen.getByText("Enough")).toBeInTheDocument();
  });
});
describe("StepPhotoCard", () => {
  it("shows a placeholder and adds a photo", () => {
    const f = vi.fn();
    const { rerender } = render(<StepPhotoCard step={2} title="Sand the edges" onAddPhoto={f} />);
    expect(screen.getByText("No photo")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Add photo to step 2" }));
    expect(f).toHaveBeenCalled();
    rerender(<StepPhotoCard step={2} title="Sand the edges" src="a.png" onAddPhoto={f} />);
    expect(screen.getByAltText("Step 2 photo")).toBeInTheDocument();
    expect(screen.queryByRole("button")).toBeNull();
  });
});
describe("ToolNeededChip", () => {
  it("says Have or Need", () => {
    const { rerender } = render(<ToolNeededChip tool="Orbital sander" owned />);
    expect(screen.getByText("Have")).toBeInTheDocument();
    rerender(<ToolNeededChip tool="Orbital sander" owned={false} />);
    expect(screen.getByText("Need")).toBeInTheDocument();
  });
});
describe("DryingCountdownRow", () => {
  it("formats minutes and hours", () => {
    const { rerender } = render(<DryingCountdownRow what="Wood glue" minutesLeft={25} />);
    expect(screen.getByText("25 min left")).toBeInTheDocument();
    expect(screen.getByText("Still drying")).toBeInTheDocument();
    rerender(<DryingCountdownRow what="Wood glue" minutesLeft={95} />);
    expect(screen.getByText("1 h 35 min left")).toBeInTheDocument();
    rerender(<DryingCountdownRow what="Wood glue" minutesLeft={120} />);
    expect(screen.getByText("2 h left")).toBeInTheDocument();
    rerender(<DryingCountdownRow what="Wood glue" minutesLeft={0} />);
    expect(screen.getByText("Dry")).toBeInTheDocument();
    expect(screen.getByText("Ready to move on")).toBeInTheDocument();
  });
});
describe("DifficultyTimeChips", () => {
  it("writes both as words", () => {
    render(<DifficultyTimeChips difficulty="medium" minutes={150} />);
    expect(screen.getByRole("group", { name: "Difficulty and time" })).toBeInTheDocument();
    expect(screen.getByText("Difficulty: Medium")).toBeInTheDocument();
    expect(screen.getByText("Time: 2 h 30 min")).toBeInTheDocument();
  });
  it("uses minutes under an hour", () => {
    render(<DifficultyTimeChips difficulty="easy" minutes={45} />);
    expect(screen.getByText("Time: 45 min")).toBeInTheDocument();
  });
});
describe("MeasurementNoteRow", () => {
  it("shows value, unit and note", () => {
    render(<MeasurementNoteRow what="Shelf width" value="84.5" unit="cm" note="Inside the frame" />);
    expect(screen.getByText("Shelf width")).toBeInTheDocument();
    expect(screen.getByText("cm")).toBeInTheDocument();
    expect(screen.getByText("Inside the frame")).toBeInTheDocument();
  });
});
describe("ProjectStageStepper", () => {
  it("marks done, now and next", () => {
    render(<ProjectStageStepper stages={["Plan", "Cut", "Assemble", "Finish"]} current={1} />);
    const items = screen.getByRole("list", { name: "Project stages" }).querySelectorAll("li");
    expect(items).toHaveLength(4);
    expect(items[0]).toHaveTextContent("Done");
    expect(items[1]).toHaveAttribute("aria-current", "step");
    expect(items[1]).toHaveTextContent("Now");
    expect(items[3]).toHaveTextContent("Next");
  });
});
describe("PatternDownloadRow", () => {
  it("downloads", () => {
    const f = vi.fn();
    render(<PatternDownloadRow name="Tote bag pattern" format="PDF" size="1.2 MB" onDownload={f} />);
    expect(screen.getByText("PDF \u00b7 1.2 MB")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Download Tote bag pattern" }));
    expect(f).toHaveBeenCalled();
  });
});
describe("SupplyLinkRow", () => {
  it("opens the store", () => {
    const f = vi.fn();
    render(<SupplyLinkRow supply="Brass hinges" store="Hardware Hub" price="$6.40" onOpen={f} />);
    expect(screen.getByText("$6.40")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Open Brass hinges at Hardware Hub" }));
    expect(f).toHaveBeenCalled();
  });
});
describe("FinishedProjectTile", () => {
  it("shows the meta and opens", () => {
    const f = vi.fn();
    render(<FinishedProjectTile title="Floating shelf" src="a.png" hours={6} finishedOn="Mar 9" onOpen={f} />);
    expect(screen.getByText("Finished Mar 9 \u00b7 6 h")).toBeInTheDocument();
    expect(screen.getByAltText("Floating shelf, finished")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Open Floating shelf" }));
    expect(f).toHaveBeenCalled();
  });
});
describe("SlipAndFixNoteRow", () => {
  it("labels slip and fix, and shows open state", () => {
    const { rerender } = render(<SlipAndFixNoteRow slip="Drilled too deep" fix="Filled with dowel and glue" />);
    expect(screen.getByText("Filled with dowel and glue")).toBeInTheDocument();
    expect(screen.getByText("Fix")).toBeInTheDocument();
    rerender(<SlipAndFixNoteRow slip="Drilled too deep" />);
    expect(screen.getByText("Not fixed yet")).toBeInTheDocument();
  });
});
describe("ProjectWorkLogRow", () => {
  it("shows the session", () => {
    render(<ProjectWorkLogRow date="Mar 4" minutes={90} note="Cut all panels" />);
    expect(screen.getByText("90 min")).toBeInTheDocument();
    expect(screen.getByText("Cut all panels")).toBeInTheDocument();
  });
});
