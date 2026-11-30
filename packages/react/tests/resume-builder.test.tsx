import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { ResumeSectionHeader, ExperienceEntryRow, SkillTagInput, EducationEntryRow, ResumeTemplatePicker, AtsScoreTile, SectionReorderRow, BulletSuggestionRow, ContactDetailsRow, PortfolioProjectTile, ExportFormatRow, ProfileCompletenessRing } from "../src";

describe("ResumeSectionHeader", () => {
  it("moves with arrow keys on the handle and adds", () => {
    const u = vi.fn(); const d = vi.fn(); const a = vi.fn();
    render(<ResumeSectionHeader title="Experience" count={3} onMoveUp={u} onMoveDown={d} onAdd={a} />);
    const h = screen.getByRole("button", { name: "Move Experience section" });
    fireEvent.keyDown(h, { key: "ArrowUp" }); fireEvent.keyDown(h, { key: "ArrowDown" });
    expect(u).toHaveBeenCalled(); expect(d).toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "Add" }));
    expect(a).toHaveBeenCalled();
  });
  it("spreads handleProps", () => {
    const f = vi.fn();
    render(<ResumeSectionHeader title="Skills" handleProps={{ onPointerDown: f }} />);
    fireEvent.pointerDown(screen.getByRole("button", { name: "Move Skills section" }));
    expect(f).toHaveBeenCalled();
  });
});

describe("ExperienceEntryRow", () => {
  it("shows the date range and Present", () => {
    const e = vi.fn();
    const { rerender } = render(<ExperienceEntryRow role="Designer" company="Goat Labs" start="Jan 2021" end="Mar 2023" onEdit={e} onRemove={() => {}} />);
    expect(screen.getByText("Jan 2021 - Mar 2023")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Edit Designer at Goat Labs" }));
    expect(e).toHaveBeenCalled();
    rerender(<ExperienceEntryRow role="Designer" company="Goat Labs" start="Jan 2021" current />);
    expect(screen.getByText("Jan 2021 - Present")).toBeInTheDocument();
  });
});

describe("SkillTagInput", () => {
  it("adds on Enter, sets level, removes", () => {
    const a = vi.fn(); const r = vi.fn(); const l = vi.fn();
    render(<SkillTagInput skills={[{ id: "1", name: "Figma", level: 3 }]} input="React" onInputChange={() => {}} onAdd={a} onRemove={r} onLevelChange={l} />);
    expect(screen.getByRole("group", { name: "Figma level, 3 of 5" })).toBeInTheDocument();
    fireEvent.keyDown(screen.getByRole("textbox", { name: "Add a skill" }), { key: "Enter" });
    expect(a).toHaveBeenCalledWith("React");
    fireEvent.click(screen.getByRole("button", { name: "Set Figma level to 5" }));
    expect(l).toHaveBeenCalledWith("1", 5);
    fireEvent.click(screen.getByRole("button", { name: "Remove Figma" }));
    expect(r).toHaveBeenCalledWith("1");
  });
  it("ignores empty Enter", () => {
    const a = vi.fn();
    render(<SkillTagInput skills={[]} input="  " onInputChange={() => {}} onAdd={a} onRemove={() => {}} />);
    fireEvent.keyDown(screen.getByRole("textbox"), { key: "Enter" });
    expect(a).not.toHaveBeenCalled();
  });
});

describe("EducationEntryRow", () => {
  it("shows years and fires edit", () => {
    const e = vi.fn();
    render(<EducationEntryRow school="State University" degree="BA Design" start="2015" end="2019" onEdit={e} />);
    expect(screen.getByText("2015 - 2019")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Edit BA Design at State University" }));
    expect(e).toHaveBeenCalled();
  });
});

describe("ResumeTemplatePicker", () => {
  it("selects by click and arrows", () => {
    const f = vi.fn();
    render(<ResumeTemplatePicker templates={[{ id: "a", name: "Classic" }, { id: "b", name: "Modern" }]} value="a" onValueChange={f} />);
    expect(screen.getByRole("radio", { name: /Classic/ })).toHaveAttribute("aria-checked", "true");
    fireEvent.keyDown(screen.getByRole("radio", { name: /Classic/ }), { key: "ArrowRight" });
    expect(f).toHaveBeenCalledWith("b");
    fireEvent.click(screen.getByRole("radio", { name: /Modern/ }));
    expect(f).toHaveBeenCalledWith("b");
  });
});

describe("AtsScoreTile", () => {
  it("shows the band word and tips", () => {
    const { rerender } = render(<AtsScoreTile score={85} tips={[{ id: "1", text: "Add keywords" }, { id: "2", text: "Use a date format", done: true }]} />);
    expect(screen.getByText("Strong")).toBeInTheDocument();
    expect(screen.getByRole("meter")).toHaveAttribute("aria-valuenow", "85");
    expect(screen.getByText("Done:")).toBeInTheDocument();
    rerender(<AtsScoreTile score={65} />);
    expect(screen.getByText("Okay")).toBeInTheDocument();
    rerender(<AtsScoreTile score={120} />);
    expect(screen.getByRole("meter")).toHaveAttribute("aria-valuenow", "100");
    rerender(<AtsScoreTile score={20} />);
    expect(screen.getByText("Needs work")).toBeInTheDocument();
  });
});

describe("SectionReorderRow", () => {
  it("disables the ends and toggles show", () => {
    const u = vi.fn(); const d = vi.fn(); const v = vi.fn();
    const { rerender } = render(<SectionReorderRow name="Skills" index={1} total={3} onMoveUp={u} onMoveDown={d} onVisibleChange={v} />);
    expect(screen.getByText("1 of 3")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Move Skills up" })).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "Move Skills down" }));
    expect(d).toHaveBeenCalled();
    fireEvent.click(screen.getByRole("checkbox", { name: "Show" }));
    expect(v).toHaveBeenCalledWith(false);
    rerender(<SectionReorderRow name="Skills" index={3} total={3} onMoveUp={u} />);
    expect(screen.getByRole("button", { name: "Move Skills down" })).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "Move Skills up" }));
    expect(u).toHaveBeenCalled();
  });
});

describe("BulletSuggestionRow", () => {
  it("uses and dismisses", () => {
    const u = vi.fn(); const d = vi.fn();
    render(<BulletSuggestionRow text="Cut load time by 40%" reason="Adds a number" onUse={u} onDismiss={d} />);
    fireEvent.click(screen.getByRole("button", { name: "Use" }));
    fireEvent.click(screen.getByRole("button", { name: "Dismiss suggestion" }));
    expect(u).toHaveBeenCalled(); expect(d).toHaveBeenCalled();
    expect(screen.getByText("Adds a number")).toBeInTheDocument();
  });
});

describe("ContactDetailsRow", () => {
  it("names each kind for screen readers", () => {
    render(<ContactDetailsRow items={[{ id: "1", kind: "email", value: "maya@example.com" }, { id: "2", kind: "location", value: "Hyderabad" }]} />);
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
    expect(screen.getByText("Email:")).toBeInTheDocument();
    expect(screen.getByText("Location:")).toBeInTheDocument();
  });
});

describe("PortfolioProjectTile", () => {
  it("renders a button when onOpen is set and a div otherwise", () => {
    const f = vi.fn();
    const { rerender } = render(<PortfolioProjectTile name="Atlas" description="Maps app" tech={["React", "Mapbox"]} onOpen={f} />);
    fireEvent.click(screen.getByRole("button", { name: "Open project Atlas" }));
    expect(f).toHaveBeenCalled();
    expect(screen.getByText("Mapbox")).toBeInTheDocument();
    rerender(<PortfolioProjectTile name="Atlas" />);
    expect(screen.queryByRole("button")).toBeNull();
  });
});

describe("ExportFormatRow", () => {
  it("chooses a format and exports", () => {
    const f = vi.fn(); const e = vi.fn();
    render(<ExportFormatRow value="pdf" onValueChange={f} onExport={e} />);
    expect(screen.getByRole("radio", { name: /PDF/ })).toHaveAttribute("aria-checked", "true");
    fireEvent.keyDown(screen.getByRole("radio", { name: /PDF/ }), { key: "ArrowRight" });
    expect(f).toHaveBeenCalledWith("link");
    fireEvent.click(screen.getByRole("button", { name: "Export" }));
    expect(e).toHaveBeenCalled();
  });
});

describe("ProfileCompletenessRing", () => {
  it("says the percent in words and lists what is missing", () => {
    const { rerender } = render(<ProfileCompletenessRing percent={72} missing={["Add a summary", "Add a photo"]} />);
    expect(screen.getByRole("img", { name: "Profile 72 percent complete" })).toBeInTheDocument();
    expect(screen.getByText("Add a summary", { exact: false })).toBeInTheDocument();
    rerender(<ProfileCompletenessRing percent={100} />);
    expect(screen.getByText("Profile complete")).toBeInTheDocument();
  });
});
