"use client";

import * as React from "react";
import {
  CommandResultGroup,
  DidYouMeanBanner,
  FacetGroup,
  FilterChipBar,
  NoResultsCard,
  PaginationFooter,
  ResultPreviewPanel,
  SavedSearchRow,
  SearchResultRow,
  SearchScopeTabs,
  SearchSuggestionList,
  SortDropdownRow,
} from "@goatui/react";

/* Live demos for the search and discovery extras set (worker C). Separate
   file so parallel workers never collide on demos.tsx. */
export function DiscoveryDemosDs() {
  const [activeId, setActiveId] = React.useState("new");

  return (
    <div className="flex flex-col gap-8">
      <SearchScopeTabs />
      <FilterChipBar />
      <SortDropdownRow resultSummary="128 results" />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <SearchSuggestionList recent={["design tokens"]} />
        <CommandResultGroup activeId={activeId} onActiveChange={setActiveId} onSelect={() => {}} />
      </div>
      <SearchResultRow
        title="Dashboard layout"
        description="Grid dashboard blocks with charts"
        category="Blocks"
        query="dash"
        meta="2d ago"
        onSelect={() => {}}
      />
      <DidYouMeanBanner onApply={() => {}} onKeepOriginal={() => {}} />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <FacetGroup />
        <SavedSearchRow onRun={() => {}} onToggleAlert={() => {}} onDelete={() => {}} />
      </div>
      <ResultPreviewPanel onClose={() => {}} onAction={() => {}} />
      <NoResultsCard query="zzz" onSuggestion={() => {}} onClear={() => {}} />
      <PaginationFooter />
    </div>
  );
}
