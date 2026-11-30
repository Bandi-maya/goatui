"use client";

import * as React from "react";
import {
  RangeFilterHistogram, ResultCountHeader, NoResultsSuggestions, MobileFilterSheet,
  FilterSummarySentence, SearchTipsCard, FacetValuePicker, DatePostedFilter,
  FilterSuggestions, TrendingSearchesCard, ResultsRefineInput, ResultViewOptions,
} from "@goatui/react";

export const GALLERY_DEMOS_SEARCH_FILTERING: Record<string, () => React.ReactElement> = {
  "range-filter-histogram": () => <RangeFilterHistogram />,
  "result-count-header": () => <ResultCountHeader />,
  "no-results-suggestions": () => <NoResultsSuggestions />,
  "mobile-filter-sheet": () => <MobileFilterSheet />,
  "filter-summary-sentence": () => <FilterSummarySentence />,
  "search-tips-card": () => <SearchTipsCard />,
  "facet-value-picker": () => <FacetValuePicker />,
  "date-posted-filter": () => <DatePostedFilter />,
  "filter-suggestions": () => <FilterSuggestions />,
  "trending-searches-card": () => <TrendingSearchesCard />,
  "results-refine-input": () => <ResultsRefineInput />,
  "result-view-options": () => <ResultViewOptions />,
};
