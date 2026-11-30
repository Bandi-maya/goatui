"use client";

import * as React from "react";
import {
  FirstUseEmptyState,
  FormErrorSummary,
  MaintenanceBlock,
  NotFoundBlock,
  OfflineBanner,
  PartialLoadErrorRow,
  PermissionDeniedCard,
  RateLimitNotice,
  ShimmerList,
  SkeletonCardGrid,
  SkeletonTextBlock,
  UploadFailedRow,
} from "@goatui/react";

/* Live demos for the loading, empty and error states set (worker C).
   Separate file so parallel workers never collide on demos.tsx. */
export function StatesDemosSt() {
  const [errors] = React.useState([
    { field: "email", label: "Email", message: "Enter a valid address" },
    { field: "name", message: "Required" },
  ]);

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
      <SkeletonTextBlock heading />
      <ShimmerList rows={3} />
      <div className="lg:col-span-2"><SkeletonCardGrid cards={3} /></div>
      <OfflineBanner onRetry={() => {}} />
      <PartialLoadErrorRow failedCount={3} onRetry={() => {}} />
      <UploadFailedRow onRetry={() => {}} onRemove={() => {}} />
      <RateLimitNotice retryAfter={45} onReset={() => {}} />
      <FormErrorSummary errors={errors} onErrorClick={() => {}} />
      <PermissionDeniedCard onAction={() => {}} />
      <NotFoundBlock onBack={() => {}} />
      <MaintenanceBlock statusHref="#" />
      <div className="lg:col-span-2"><FirstUseEmptyState onCta={() => {}} onSkip={() => {}} /></div>
    </div>
  );
}
