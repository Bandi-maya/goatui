import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { SpeciesSightingRow, FieldNoteCard, LifeListSpeciesRow, HabitatTagChips, MoonPhaseTile, TideTimeRow, SubmitStatusRow, SightingCountStepper, SpeciesRarityScale, ActivityTimeStrip, ObserverLevelTile, SightingVerificationVotes } from "../src";

describe("SpeciesSightingRow", () => {
  it("bands the confidence in words", () => {
    const f = vi.fn();
    const { rerender } = render(<SpeciesSightingRow name="Grey heron" species="Ardea cinerea" confidence={92} count={2} onOpen={f} />);
    expect(screen.getByText("High 92%")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Open sighting: Grey heron" }));
    expect(f).toHaveBeenCalled();
    rerender(<SpeciesSightingRow name="Grey heron" confidence={70} />);
    expect(screen.getByText("Likely 70%")).toBeInTheDocument();
    rerender(<SpeciesSightingRow name="Grey heron" confidence={30} />);
    expect(screen.getByText("Unsure 30%")).toBeInTheDocument();
  });
});
describe("FieldNoteCard", () => {
  it("renders tags and edits", () => {
    const f = vi.fn();
    render(<FieldNoteCard title="Reedbed" note="Heard a bittern at dusk." date="May 2" tags={["dusk", "wetland"]} onEdit={f} />);
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
    fireEvent.click(screen.getByRole("button", { name: "Edit note: Reedbed" }));
    expect(f).toHaveBeenCalled();
  });
});
describe("LifeListSpeciesRow", () => {
  it("toggles seen", () => {
    const f = vi.fn();
    const { rerender } = render(<LifeListSpeciesRow name="Kingfisher" seen={false} onSeenChange={f} />);
    expect(screen.getByText("Not yet")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("checkbox", { name: "Kingfisher, seen" }));
    expect(f).toHaveBeenCalledWith(true);
    rerender(<LifeListSpeciesRow name="Kingfisher" seen firstSeen="Apr 9" onSeenChange={f} />);
    expect(screen.getByText("Apr 9")).toBeInTheDocument();
  });
});
describe("HabitatTagChips", () => {
  it("toggles chips", () => {
    const f = vi.fn();
    render(<HabitatTagChips habitats={[{ id: "w", name: "Wetland" }, { id: "f", name: "Forest" }]} value={["w"]} onValueChange={f} />);
    expect(screen.getByRole("button", { name: /Wetland/ })).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(screen.getByRole("button", { name: "Forest" }));
    expect(f).toHaveBeenCalledWith(["w", "f"]);
    fireEvent.click(screen.getByRole("button", { name: /Wetland/ }));
    expect(f).toHaveBeenCalledWith([]);
  });
});
describe("MoonPhaseTile", () => {
  it("names the phase and shows illumination", () => {
    render(<MoonPhaseTile phase="waxing-gibbous" illumination={78} date="May 3" />);
    expect(screen.getByText("Waxing gibbous")).toBeInTheDocument();
    expect(screen.getByText("78% lit \u00b7 May 3")).toBeInTheDocument();
  });
  it("renders every phase", () => {
    for (const p of ["new", "waxing-crescent", "first-quarter", "waxing-gibbous", "full", "waning-gibbous", "last-quarter", "waning-crescent"] as const) {
      const { unmount } = render(<MoonPhaseTile phase={p} />);
      unmount();
    }
  });
});
describe("TideTimeRow", () => {
  it("says high or low in words", () => {
    const { rerender } = render(<TideTimeRow kind="high" time="06:42" height="1.8 m" next />);
    expect(screen.getByText("High tide")).toBeInTheDocument();
    expect(screen.getByText("Next")).toBeInTheDocument();
    rerender(<TideTimeRow kind="low" time="12:55" height="0.4 m" />);
    expect(screen.getByText("Low tide")).toBeInTheDocument();
  });
});
describe("SubmitStatusRow", () => {
  it("words the state and retries on failure only", () => {
    const f = vi.fn();
    const { rerender } = render(<SubmitStatusRow title="Heron sighting" state="accepted" onRetry={f} />);
    expect(screen.getByRole("status")).toHaveTextContent("Accepted");
    expect(screen.queryByRole("button")).toBeNull();
    rerender(<SubmitStatusRow title="Heron sighting" state="failed" onRetry={f} />);
    fireEvent.click(screen.getByRole("button", { name: "Retry Heron sighting" }));
    expect(f).toHaveBeenCalled();
  });
});
describe("SightingCountStepper", () => {
  it("steps and stops at zero", () => {
    const f = vi.fn();
    const { rerender } = render(<SightingCountStepper species="Mallard" count={3} onCountChange={f} />);
    fireEvent.click(screen.getByRole("button", { name: "More Mallard" }));
    fireEvent.click(screen.getByRole("button", { name: "Fewer Mallard" }));
    expect(f).toHaveBeenCalledWith(4); expect(f).toHaveBeenCalledWith(2);
    rerender(<SightingCountStepper species="Mallard" count={0} onCountChange={f} />);
    expect(screen.getByRole("button", { name: "Fewer Mallard" })).toBeDisabled();
  });
});
describe("SpeciesRarityScale", () => {
  it("names the level", () => {
    render(<SpeciesRarityScale level={4} />);
    expect(screen.getByRole("img", { name: "Rarity: Rare, 4 of 5" })).toBeInTheDocument();
  });
});
describe("ActivityTimeStrip", () => {
  it("names each part", () => {
    render(<ActivityTimeStrip activity={[3, 1, 2, 0]} />);
    expect(screen.getByLabelText("Dawn: High")).toBeInTheDocument();
    expect(screen.getByLabelText("Night: None")).toBeInTheDocument();
    expect(screen.getAllByRole("listitem")).toHaveLength(4);
  });
});
describe("ObserverLevelTile", () => {
  it("writes the counts", () => {
    render(<ObserverLevelTile level="Naturalist" observations={42} nextAt={100} />);
    expect(screen.getByText("42 of 100 observations")).toBeInTheDocument();
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "42");
  });
});
describe("SightingVerificationVotes", () => {
  it("votes and shows pressed", () => {
    const f = vi.fn();
    render(<SightingVerificationVotes agree={5} disagree={1} vote="agree" onVote={f} />);
    expect(screen.getByRole("button", { name: /Agree/ })).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(screen.getByRole("button", { name: /Disagree/ }));
    expect(f).toHaveBeenCalledWith("disagree");
  });
});
