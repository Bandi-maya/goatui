import { render, screen, fireEvent } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import {
  SearchResultRow,
  SearchSuggestionList,
  FilterChipBar,
  SortDropdownRow,
  FacetGroup,
  NoResultsCard,
  CommandResultGroup,
  SearchScopeTabs,
  ResultPreviewPanel,
  SavedSearchRow,
  DidYouMeanBanner,
  PaginationFooter,
} from "../src";

describe("SearchResultRow", () => {
  it("highlights the query match and fires onSelect", () => {
    const onSelect = vi.fn();
    render(<SearchResultRow title="Dashboard layout" description="Grid dashboard blocks" query="dash" onSelect={onSelect} />);
    const marks = document.querySelectorAll("mark");
    expect(marks.length).toBeGreaterThanOrEqual(1);
    expect(marks[0].textContent?.toLowerCase()).toBe("dash");
    fireEvent.click(screen.getByRole("option"));
    expect(onSelect).toHaveBeenCalled();
  });
});

describe("SearchSuggestionList", () => {
  it("shows recent items without a query and filters suggestions with one", () => {
    const onSelect = vi.fn();
    const onRemove = vi.fn();
    const { rerender } = render(
      <SearchSuggestionList recent={["tokens"]} onSelect={onSelect} onRemoveRecent={onRemove} />,
    );
    expect(screen.getByText("Recent")).toBeTruthy();
    fireEvent.click(screen.getByLabelText("Remove tokens from recent"));
    expect(onRemove).toHaveBeenCalledWith("tokens");
    rerender(<SearchSuggestionList query="dark" onSelect={onSelect} />);
    expect(screen.queryByText("Recent")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "dark mode palette" }));
    expect(onSelect).toHaveBeenCalledWith("dark mode palette");
  });
});

describe("FilterChipBar", () => {
  it("toggles chips with counts and clears all", () => {
    render(<FilterChipBar />);
    const docs = screen.getByRole("button", { name: /Docs/ });
    expect(docs.getAttribute("aria-pressed")).toBe("false");
    fireEvent.click(docs);
    expect(docs.getAttribute("aria-pressed")).toBe("true");
    expect(screen.getByText("42")).toBeTruthy();
    fireEvent.click(screen.getByText("Clear"));
    expect(docs.getAttribute("aria-pressed")).toBe("false");
  });
});

describe("SortDropdownRow", () => {
  it("opens the listbox and changes the sort", () => {
    const onChange = vi.fn();
    render(<SortDropdownRow resultSummary="128 results" onChange={onChange} />);
    expect(screen.getByText("128 results")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Sort by" }));
    fireEvent.click(screen.getByRole("option", { name: "Newest first" }));
    expect(onChange).toHaveBeenCalledWith("newest");
    expect(screen.getByRole("button", { name: "Sort by" }).textContent).toContain("Newest first");
  });
});

describe("FacetGroup", () => {
  it("toggles values and expands collapsed facets", () => {
    const onChange = vi.fn();
    render(<FacetGroup onChange={onChange} maxVisible={2} />);
    expect(screen.queryByText("Svelte")).toBeNull();
    fireEvent.click(screen.getByText(/Show 3 more/));
    fireEvent.click(screen.getByLabelText(/React/));
    expect(onChange).toHaveBeenCalledWith(["react"]);
  });
});

describe("NoResultsCard", () => {
  it("shows the query and fires suggestion and clear", () => {
    const onSuggestion = vi.fn();
    const onClear = vi.fn();
    render(<NoResultsCard query="zzz" onSuggestion={onSuggestion} onClear={onClear} />);
    expect(screen.getByText('No results for "zzz"')).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "dark mode" }));
    expect(onSuggestion).toHaveBeenCalledWith("dark mode");
    fireEvent.click(screen.getByRole("button", { name: "Clear search" }));
    expect(onClear).toHaveBeenCalled();
  });
});

describe("CommandResultGroup", () => {
  it("tracks active item on hover and selects", () => {
    const onActive = vi.fn();
    const onSelect = vi.fn();
    render(<CommandResultGroup activeId="new" onActiveChange={onActive} onSelect={onSelect} />);
    expect(screen.getByText("Actions")).toBeTruthy();
    fireEvent.mouseEnter(screen.getByRole("option", { name: /Open recent/ }));
    expect(onActive).toHaveBeenCalledWith("open");
    fireEvent.click(screen.getByRole("option", { name: /New project/ }));
    expect(onSelect).toHaveBeenCalledWith("new");
  });
});

describe("SearchScopeTabs", () => {
  it("switches scope with counts", () => {
    const onChange = vi.fn();
    render(<SearchScopeTabs onChange={onChange} />);
    const docs = screen.getByRole("tab", { name: /Docs/ });
    expect(docs.getAttribute("aria-selected")).toBe("false");
    fireEvent.click(docs);
    expect(onChange).toHaveBeenCalledWith("docs");
    expect(screen.getByRole("tab", { name: /All/ }).getAttribute("aria-selected")).toBe("false");
  });
});

describe("ResultPreviewPanel", () => {
  it("renders metadata and sections, closes and acts", () => {
    const onClose = vi.fn();
    const onAction = vi.fn();
    render(<ResultPreviewPanel open onClose={onClose} onAction={onAction} />);
    expect(screen.getByRole("complementary")).toBeTruthy();
    expect(screen.getByText("Installs:")).toBeTruthy();
    fireEvent.click(screen.getByLabelText("Close preview"));
    expect(onClose).toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "Open" }));
    expect(onAction).toHaveBeenCalled();
  });
});

describe("SavedSearchRow", () => {
  it("runs, toggles alert and deletes", () => {
    const onRun = vi.fn();
    const onToggle = vi.fn();
    const onDelete = vi.fn();
    render(<SavedSearchRow onRun={onRun} onToggleAlert={onToggle} onDelete={onDelete} />);
    fireEvent.click(screen.getByRole("button", { name: "Dashboard components" }));
    expect(onRun).toHaveBeenCalled();
    const sw = screen.getByRole("switch");
    expect(sw.getAttribute("aria-checked")).toBe("false");
    fireEvent.click(sw);
    expect(onToggle).toHaveBeenCalledWith(true);
    fireEvent.click(screen.getByLabelText("Delete saved search Dashboard components"));
    expect(onDelete).toHaveBeenCalled();
  });
});

describe("DidYouMeanBanner", () => {
  it("applies the suggestion or keeps the original", () => {
    const onApply = vi.fn();
    const onKeep = vi.fn();
    render(<DidYouMeanBanner original="dashbord" suggestion="dashboard" onApply={onApply} onKeepOriginal={onKeep} />);
    fireEvent.click(screen.getByRole("button", { name: "dashboard" }));
    expect(onApply).toHaveBeenCalledWith("dashboard");
    fireEvent.click(screen.getByRole("button", { name: 'Keep "dashbord"' }));
    expect(onKeep).toHaveBeenCalled();
  });
});

describe("PaginationFooter", () => {
  it("paginates with an accurate result range", () => {
    const onPageChange = vi.fn();
    render(<PaginationFooter total={128} pageSize={20} onPageChange={onPageChange} />);
    expect(screen.getByTestId("pagination-summary").textContent).toBe("Showing 1-20 of 128 results");
    fireEvent.click(screen.getByRole("button", { name: "Next" }));
    expect(onPageChange).toHaveBeenCalledWith(2);
    expect(screen.getByTestId("pagination-summary").textContent).toBe("Showing 21-40 of 128 results");
    expect(screen.getByText("Page 2 of 7")).toBeTruthy();
  });

  it("clamps the last page range", () => {
    render(<PaginationFooter defaultPage={7} total={128} pageSize={20} />);
    expect(screen.getByTestId("pagination-summary").textContent).toBe("Showing 121-128 of 128 results");
    expect((screen.getByRole("button", { name: "Next" }) as HTMLButtonElement).disabled).toBe(true);
  });
});
