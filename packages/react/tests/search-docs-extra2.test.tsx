import * as React from "react";
import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { SearchBar, CommandSearchInput, FacetedFilterSidebar, FilterChipsBar, SavedViewsBar, SortMenu, ActiveFilterSummary, ResultList, RecentSearches, TabbedCodeBlock, Callout, ApiPropsTable, ShortcutList, TableOfContents, DocsPageHeader } from "../src";
import { CodeBlockWorker as CodeBlock } from "../src/components/code-block-worker";
import { KbdWorker as Kbd } from "../src/components/kbd-worker";
import { ChangelogEntryExtra2 as ChangelogEntry, ChangelogEntryListExtra2 as ChangelogEntryList } from "../src/components/changelog-entry-extra2";

describe("SearchBar", () => {
  const suggestions = [{ id: "s1", label: "Tables" }, { id: "s2", label: "Tabs", hint: "component" }];
  it("filters via keyboard and selects a suggestion", () => {
    const onSelect = vi.fn();
    render(<SearchBar suggestions={suggestions} onSelect={onSelect} />);
    const input = screen.getByRole("combobox");
    fireEvent.focus(input);
    fireEvent.keyDown(input, { key: "ArrowDown" });
    fireEvent.keyDown(input, { key: "Enter" });
    expect(onSelect).toHaveBeenCalledWith("s2");
  });
  it("clears the query", () => {
    render(<SearchBar defaultQuery="abc" />);
    fireEvent.click(screen.getByRole("button", { name: "Clear search" }));
    expect(screen.getByRole("combobox")).toHaveValue("");
  });
  it("submits on Enter with no active suggestion", () => {
    const onSubmit = vi.fn();
    render(<SearchBar onSubmit={onSubmit} />);
    fireEvent.keyDown(screen.getByRole("combobox"), { key: "Enter" });
    expect(onSubmit).toHaveBeenCalled();
  });
});

describe("CommandSearchInput", () => {
  it("renders shortcut hint", () => {
    render(<CommandSearchInput />);
    expect(screen.getByText("⌘")).toBeInTheDocument();
    expect(screen.getByText("K")).toBeInTheDocument();
  });
});

describe("FacetedFilterSidebar", () => {
  const facets = [{ id: "type", label: "Type", options: [{ id: "doc", label: "Docs", count: 12 }, { id: "comp", label: "Components", count: 40 }] }];
  it("toggles options and clears all", () => {
    const onChange = vi.fn();
    render(<FacetedFilterSidebar facets={facets} onChange={onChange} />);
    fireEvent.click(screen.getByRole("checkbox", { name: /Docs/ }));
    expect(onChange).toHaveBeenLastCalledWith({ type: ["doc"] });
    fireEvent.click(screen.getByRole("button", { name: "Clear all" }));
    expect(onChange).toHaveBeenLastCalledWith({});
  });
});

describe("FilterChipsBar", () => {
  const chips = [{ id: "a", label: "Open", count: 3 }, { id: "b", label: "Closed" }];
  it("multi-selects chips", () => {
    const onChange = vi.fn();
    render(<FilterChipsBar chips={chips} onChange={onChange} />);
    fireEvent.click(screen.getByRole("button", { name: /Open/ }));
    expect(onChange).toHaveBeenCalledWith(["a"]);
  });
  it("single mode radios", () => {
    const onChange = vi.fn();
    render(<FilterChipsBar chips={chips} selectionMode="single" onChange={onChange} />);
    fireEvent.click(screen.getByRole("radio", { name: "Open 3" }));
    fireEvent.click(screen.getByRole("radio", { name: "Closed" }));
    expect(onChange).toHaveBeenLastCalledWith(["b"]);
  });
});

describe("SavedViewsBar", () => {
  it("selects a view and fires save", () => {
    const onSelect = vi.fn();
    const onSaveCurrent = vi.fn();
    render(<SavedViewsBar views={[{ id: "v1", label: "Mine" }, { id: "v2", label: "All" }]} onSelect={onSelect} onSaveCurrent={onSaveCurrent} />);
    fireEvent.click(screen.getByRole("tab", { name: "All" }));
    expect(onSelect).toHaveBeenCalledWith("v2");
    fireEvent.click(screen.getByRole("button", { name: /Save current/ }));
    expect(onSaveCurrent).toHaveBeenCalled();
  });
});

describe("SortMenu", () => {
  const options = [{ id: "new", label: "Newest" }, { id: "az", label: "A to Z" }];
  it("picks an option and flips direction", () => {
    const onChange = vi.fn();
    render(<SortMenu options={options} defaultValue="new" onChange={onChange} />);
    fireEvent.click(screen.getByRole("button", { name: /Sort:/ }));
    fireEvent.click(screen.getByRole("option", { name: "A to Z" }));
    expect(onChange).toHaveBeenCalledWith("az", "asc");
    fireEvent.click(screen.getByRole("button", { name: /switch to descending/ }));
    expect(onChange).toHaveBeenCalledWith("az", "desc");
  });
});

describe("ActiveFilterSummary", () => {
  it("removes a filter and clears all", () => {
    const onRemove = vi.fn();
    const onClearAll = vi.fn();
    render(<ActiveFilterSummary filters={[{ id: "f1", label: "Open", group: "Status" }]} resultCount={7} onRemove={onRemove} onClearAll={onClearAll} />);
    expect(screen.getByText("7")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Remove filter Open" }));
    expect(onRemove).toHaveBeenCalledWith("f1");
    fireEvent.click(screen.getByRole("button", { name: "Clear all" }));
    expect(onClearAll).toHaveBeenCalled();
  });
  it("renders nothing with no filters and no count", () => {
    const { container } = render(<ActiveFilterSummary />);
    expect(container.firstChild).toBeNull();
  });
});

describe("ResultList", () => {
  const results = [{ id: "1", title: "Kanban board", description: "Drag cards between columns", meta: "component" }];
  it("highlights the query", () => {
    render(<ResultList results={results} highlightQuery="cards" />);
    expect(screen.getByText("cards").tagName).toBe("MARK");
  });
  it("shows empty message", () => {
    render(<ResultList results={[]} />);
    expect(screen.getByText("No results")).toBeInTheDocument();
  });
});

describe("RecentSearches", () => {
  it("selects and clears", () => {
    const onSelect = vi.fn();
    const onClear = vi.fn();
    render(<RecentSearches searches={["kanban", "kbd"]} onSelect={onSelect} onClear={onClear} />);
    fireEvent.click(screen.getByRole("button", { name: /kanban/ }));
    expect(onSelect).toHaveBeenCalledWith("kanban");
    fireEvent.click(screen.getByRole("button", { name: "Clear" }));
    expect(onClear).toHaveBeenCalled();
  });
});

describe("Docs UI", () => {
  it("CodeBlock copies and shows feedback", async () => {
    Object.assign(navigator, { clipboard: { writeText: vi.fn().mockResolvedValue(undefined) } });
    render(<CodeBlock code="npm i @goatui/react" language="bash" />);
    fireEvent.click(screen.getByRole("button", { name: "Copy code" }));
    expect(navigator.clipboard.writeText).toHaveBeenCalledWith("npm i @goatui/react");
    expect(await screen.findByRole("button", { name: "Copied" })).toBeInTheDocument();
  });
  it("TabbedCodeBlock switches tabs", () => {
    render(<TabbedCodeBlock tabs={[{ id: "npm", label: "npm", code: "npm i x" }, { id: "pnpm", label: "pnpm", code: "pnpm add x" }]} />);
    expect(screen.getByText("npm i x")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("tab", { name: "pnpm" }));
    expect(screen.getByText("pnpm add x")).toBeInTheDocument();
  });
  it("Callout renders variant defaults", () => {
    render(<Callout variant="warning">Careful now.</Callout>);
    expect(screen.getByRole("note")).toBeInTheDocument();
    expect(screen.getByText("Warning")).toBeInTheDocument();
    expect(screen.getByText("Careful now.")).toBeInTheDocument();
  });
  it("ApiPropsTable renders rows with required marker", () => {
    render(<ApiPropsTable rows={[{ name: "value", type: "string", default: "-", description: "Controlled value.", required: true }]} />);
    expect(screen.getByText("value")).toBeInTheDocument();
    expect(screen.getByText("Controlled value.")).toBeInTheDocument();
    expect(screen.getByLabelText("required")).toBeInTheDocument();
  });
  it("ShortcutList renders Kbd combos", () => {
    render(<ShortcutList shortcuts={[{ id: "s", keys: ["⌘", "Shift", "P"], description: "Command palette" }]} />);
    expect(screen.getByText("Command palette")).toBeInTheDocument();
    expect(screen.getByText("Shift")).toBeInTheDocument();
  });
  it("ChangelogEntry groups items", () => {
    render(<ChangelogEntry version="0.2.0" date="Nov 29" groups={{ added: ["SearchBar"], fixed: ["Focus ring"] }} />);
    expect(screen.getByText("0.2.0")).toBeInTheDocument();
    expect(screen.getByText("Added")).toBeInTheDocument();
    expect(screen.getByText("SearchBar")).toBeInTheDocument();
    expect(screen.getByText("Fixed")).toBeInTheDocument();
  });
  it("ChangelogEntryList renders entries", () => {
    render(<ChangelogEntryList entries={[{ version: "0.2.0" }, { version: "0.1.0" }]} />);
    expect(screen.getByText("Changelog")).toBeInTheDocument();
    expect(screen.getByText("0.1.0")).toBeInTheDocument();
  });
  it("TableOfContents marks the active item", () => {
    render(<TableOfContents items={[{ id: "install", label: "Installation" }, { id: "usage", label: "Usage", level: 3 }]} activeId="usage" />);
    expect(screen.getByRole("link", { name: "Usage" })).toHaveAttribute("aria-current", "location");
  });
  it("DocsPageHeader renders badge", () => {
    render(<DocsPageHeader eyebrow="Components" title="SearchBar" badge="New" description="Search with suggestions." />);
    expect(screen.getByRole("heading", { name: "SearchBar" })).toBeInTheDocument();
    expect(screen.getByText("New")).toBeInTheDocument();
  });
});
