import * as React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import {
  RangeFilterHistogram,
  ResultCountHeader,
  NoResultsSuggestions,
  MobileFilterSheet,
  FilterSummarySentence,
  SearchTipsCard,
  FacetValuePicker,
  DatePostedFilter,
  FilterSuggestions,
  TrendingSearchesCard,
  ResultsRefineInput,
  ResultViewOptions,
} from "../src";

describe("RangeFilterHistogram", () => {
  it("applies a valid range and rejects an inverted one", () => {
    const onApply = vi.fn();
    render(<RangeFilterHistogram min={0} max={10000} onApply={onApply} />);
    fireEvent.change(screen.getByLabelText("Minimum price"), { target: { value: "1000" } });
    fireEvent.change(screen.getByLabelText("Maximum price"), { target: { value: "500" } });
    const apply = screen.getByRole("button", { name: "Apply" }) as HTMLButtonElement;
    expect(apply.disabled).toBe(true);
    expect(screen.getByRole("alert")).toBeTruthy();
    fireEvent.change(screen.getByLabelText("Maximum price"), { target: { value: "4000" } });
    expect(apply.disabled).toBe(false);
    fireEvent.click(apply);
    expect(onApply).toHaveBeenCalledWith({ min: 1000, max: 4000 });
  });
});

describe("ResultCountHeader", () => {
  it("shows count, query and clears", () => {
    const onClearQuery = vi.fn();
    render(<ResultCountHeader count={24} query="linen shirts" onClearQuery={onClearQuery} />);
    expect(screen.getByText(/24/)).toBeTruthy();
    expect(screen.getByText(/linen shirts/)).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: /Clear/ }));
    expect(onClearQuery).toHaveBeenCalledTimes(1);
  });
});

describe("NoResultsSuggestions", () => {
  it("offers the correction, popular queries and clear-filters", () => {
    const onUseSuggestion = vi.fn();
    const onClearFilters = vi.fn();
    render(<NoResultsSuggestions onUseSuggestion={onUseSuggestion} onClearFilters={onClearFilters} />);
    const matches = screen.getAllByRole("button", { name: "linen shirts" });
    fireEvent.click(matches[0]);
    expect(onUseSuggestion).toHaveBeenCalledWith("linen shirts");
    fireEvent.click(screen.getByRole("button", { name: /monsoon sale/ }));
    expect(onUseSuggestion).toHaveBeenCalledWith("monsoon sale");
    fireEvent.click(screen.getByRole("button", { name: "Clear all filters" }));
    expect(onClearFilters).toHaveBeenCalledTimes(1);
  });
});

describe("MobileFilterSheet", () => {
  it("toggles options and applies", () => {
    const onToggleOption = vi.fn();
    const onApply = vi.fn();
    render(<MobileFilterSheet appliedCount={2} onToggleOption={onToggleOption} onApply={onApply} />);
    expect(screen.getByRole("dialog", { name: "Filters" })).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Khadi Works" }));
    expect(onToggleOption).toHaveBeenCalledWith("f-brand", "Khadi Works", true);
    expect(screen.getByRole("button", { name: "Show 2 results" })).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Show 2 results" }));
    expect(onApply).toHaveBeenCalledTimes(1);
  });
});

describe("FilterSummarySentence", () => {
  it("renders tokens inline and reports edits", () => {
    const onEditToken = vi.fn();
    render(<FilterSummarySentence onEditToken={onEditToken} />);
    expect(screen.getByText(/newest first/)).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "under Rs 2,000" }));
    expect(onEditToken).toHaveBeenCalledWith("t-price");
  });
});

describe("SearchTipsCard", () => {
  it("fires try-example with the sample query", () => {
    const onTryExample = vi.fn();
    render(<SearchTipsCard onTryExample={onTryExample} />);
    fireEvent.click(screen.getByRole("button", { name: "from:asha" }));
    expect(onTryExample).toHaveBeenCalledWith("from:asha");
  });
});

describe("FacetValuePicker", () => {
  it("searches values, selects with counts and expands", () => {
    const onChange = vi.fn();
    render(<FacetValuePicker onChange={onChange} />);
    fireEvent.change(screen.getByLabelText("Search brand values"), { target: { value: "loom" } });
    expect(screen.queryByText("Aloe & Co")).toBeNull();
    fireEvent.change(screen.getByLabelText("Search brand values"), { target: { value: "" } });
    fireEvent.click(screen.getByText("Northern"));
    expect(onChange).toHaveBeenCalledWith(["v-2"]);
    expect(screen.getByText("Show 3 more")).toBeTruthy();
    fireEvent.click(screen.getByText("Show 3 more"));
    expect(screen.getByText("Fair Thread")).toBeTruthy();
  });
});

describe("DatePostedFilter", () => {
  it("picks a relative window and reveals the custom label", () => {
    const onChange = vi.fn();
    render(<DatePostedFilter onChange={onChange} />);
    expect(screen.getByRole("radiogroup", { name: "Date posted" })).toBeTruthy();
    fireEvent.click(screen.getByText("Custom range"));
    expect(onChange).toHaveBeenCalledWith("custom");
    expect(screen.getByText("1 Nov - 29 Nov")).toBeTruthy();
  });
});

describe("FilterSuggestions", () => {
  it("applies a suggestion", () => {
    const onApply = vi.fn();
    render(<FilterSuggestions onApply={onApply} />);
    fireEvent.click(screen.getByText("Files changed this week"));
    expect(onApply).toHaveBeenCalledWith("fs-2");
  });
});

describe("TrendingSearchesCard", () => {
  it("ranks items and fires search on pick", () => {
    const onSearch = vi.fn();
    render(<TrendingSearchesCard onSearch={onSearch} />);
    expect(screen.getByText("1,284")).toBeTruthy();
    fireEvent.click(screen.getByText("linen shirts"));
    expect(onSearch).toHaveBeenCalledWith("linen shirts");
  });
});

describe("ResultsRefineInput", () => {
  it("reports live match counts and clears", () => {
    const onRefine = vi.fn();
    render(<ResultsRefineInput onRefine={onRefine} />);
    expect(screen.getByRole("status").textContent).toMatch(/Refine 24 results/);
    fireEvent.change(screen.getByLabelText("Filter within results"), { target: { value: "lin" } });
    expect(onRefine).toHaveBeenLastCalledWith("lin", 15);
    expect(screen.getByRole("status").textContent).toMatch(/15 of 24 results/);
    fireEvent.click(screen.getByLabelText("Clear refinement"));
    expect(onRefine).toHaveBeenLastCalledWith("", 24);
  });
});

describe("ResultViewOptions", () => {
  it("emits merged density and preview changes", () => {
    const onChange = vi.fn();
    render(<ResultViewOptions onChange={onChange} />);
    fireEvent.click(screen.getByRole("radio", { name: "compact" }));
    expect(onChange).toHaveBeenCalledWith({ density: "compact", showPreviews: true });
    fireEvent.click(screen.getByLabelText("Show previews"));
    expect(onChange).toHaveBeenCalledWith({ density: "compact", showPreviews: false });
  });
});
