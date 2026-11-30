# Gallery migration notes: Search and filtering UI

Twelve search/filtering components for `@goatui/react`, all new designs in
the package's editorial card style. Nine of the named items were already
claimed and were replaced: faceted filter sidebar (FacetedFilterSidebar),
active filter chip bar (FilterChipsBar + ActiveFilterSummary), sort dropdown
(SortMenu), saved search row (SavedViewsBar), result card with highlights
(ResultList), recent searches (RecentSearches + MobileSearch recents) - all
from the Search/filter worker; quick filter segmented bar (batch-9
SegmentedControl), search scope selector (SearchSelect/combobox primitives),
and the no-results empty state (Layout's SearchEmptyState - this ships the
suggestions design instead).

## Components
RangeFilterHistogram, ResultCountHeader, NoResultsSuggestions,
MobileFilterSheet, FilterSummarySentence, SearchTipsCard, FacetValuePicker,
DatePostedFilter, FilterSuggestions, TrendingSearchesCard,
ResultsRefineInput, ResultViewOptions.

## Wiring for the integrator
- Exports appended at the END of `packages/react/src/index.ts` under
  `// Gallery migration: Search and filtering UI`:

```ts
export { RangeFilterHistogram, type RangeFilterHistogramProps } from "./components/range-filter-histogram";
export { ResultCountHeader, type ResultCountHeaderProps } from "./components/result-count-header";
export { NoResultsSuggestions, type NoResultsSuggestionsProps } from "./components/no-results-suggestions";
export { MobileFilterSheet, type MobileFilterSheetProps, type FilterSheetFacet } from "./components/mobile-filter-sheet";
export { FilterSummarySentence, type FilterSummarySentenceProps, type FilterToken } from "./components/filter-summary-sentence";
export { SearchTipsCard, type SearchTipsCardProps, type SearchTip } from "./components/search-tips-card";
export { FacetValuePicker, type FacetValuePickerProps, type FacetValue } from "./components/facet-value-picker";
export { DatePostedFilter, type DatePostedFilterProps, type DatePostedOption } from "./components/date-posted-filter";
export { FilterSuggestions, type FilterSuggestionsProps, type FilterSuggestion } from "./components/filter-suggestions";
export { TrendingSearchesCard, type TrendingSearchesCardProps, type TrendingSearch } from "./components/trending-searches-card";
export { ResultsRefineInput, type ResultsRefineInputProps } from "./components/results-refine-input";
export { ResultViewOptions, type ResultViewOptionsProps, type ResultViewOptionsValue, type ResultDensity } from "./components/result-view-options";
```

- Docs entries: `app/docs/package/gallery-docs-search-filtering.ts`
  (`GALLERY_DOCS_SEARCH_FILTERING`) - spread into the docs data like the
  other `GALLERY_DOCS_*` collections.
- Demos: `app/docs/package/gallery-demos-search-filtering.tsx`
  (`GALLERY_DEMOS_SEARCH_FILTERING`) - keyed by slug, one per component.
- Tests: `packages/react/tests/search-filtering-ui.test.tsx` (12 tests).

## Design decisions vs nearest neighbors
- FilterSummarySentence is a sentence with clickable tokens, deliberately
  not FilterChipsBar/ActiveFilterSummary chips.
- NoResultsSuggestions is a recovery block (did-you-mean + popular +
  clear), not the SearchEmptyState empty state.
- MobileFilterSheet is a bottom-sheet drawer with apply, not MobileSearch.
- TrendingSearchesCard ranks popular queries with deltas; RecentSearches is
  personal history.
- ResultsRefineInput narrows the CURRENT results, not a new search.
- No new icons: reuses X, ArrowRight, ArrowUp, ArrowDown, Minus.

## Conventions followed
api-conventions.md: token-only Tailwind, forwardRef, cn() last, no any,
sample data as default props, tone tokens only, aria roles (dialog,
radiogroup/radio, alert, status, aria-pressed) on the interactive parts.
