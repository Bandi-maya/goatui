"use client";

import * as React from "react";
import {
  AdPersonalizationCard,
  ConnectedAccountScopes,
  CookieCategoryRow,
  DataDeletionBanner,
  DataDownloadRow,
  LocationSharingCard,
  PrivacyCheckupCard,
  PrivacyLabelChips,
  RetentionPicker,
  SecurityKeyStepCard,
  ThirdPartyAppRow,
} from "@goatui/react";

/* Live demos for the privacy and data controls extras set (worker C). Separate
   file so parallel workers never collide on demos.tsx. */
export function PrivacyDemosPv() {
  const [downloadStatus, setDownloadStatus] = React.useState<"not-requested" | "processing" | "ready" | "expired">("not-requested");
  const [deletionUndone, setDeletionUndone] = React.useState(false);
  const [keyStep, setKeyStep] = React.useState(0);

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
      <div className="flex flex-col gap-2 lg:col-span-2">
        <CookieCategoryRow name="Strictly necessary" description="Sign-in, security and load balancing." required />
        <CookieCategoryRow name="Analytics cookies" onChange={() => {}} />
        <CookieCategoryRow name="Marketing cookies" description="Measure campaigns across sites." onChange={() => {}} />
      </div>
      <DataDownloadRow
        status={downloadStatus}
        onRequest={() => setDownloadStatus("processing")}
        onDownload={() => {}}
      />
      <div className="flex gap-2 self-start">
        <button onClick={() => setDownloadStatus("ready")} className="rounded-md border border-border px-2.5 py-1 text-xs">Mark ready</button>
        <button onClick={() => setDownloadStatus("expired")} className="rounded-md border border-border px-2.5 py-1 text-xs">Expire</button>
      </div>
      <ConnectedAccountScopes onManage={() => {}} onDisconnect={() => {}} />
      <AdPersonalizationCard onChange={() => {}} />
      <RetentionPicker onChange={() => {}} />
      <PrivacyCheckupCard onReview={() => {}} />
      <LocationSharingCard onChange={() => {}} />
      <PrivacyLabelChips />
      <div className="lg:col-span-2">
        {deletionUndone ? (
          <p className="rounded-lg border border-border bg-card px-4 py-3 text-xs text-muted-foreground">Deletion undone. Your data is safe.</p>
        ) : (
          <DataDeletionBanner onUndo={() => setDeletionUndone(true)} onLearnMore={() => {}} />
        )}
      </div>
      <div className="flex flex-col gap-2 lg:col-span-2">
        <ThirdPartyAppRow onRevoke={() => {}} />
        <ThirdPartyAppRow appName="Notion" developer="Notion Labs" scopesSummary="Profile" lastUsed="3 days ago" onRevoke={() => {}} />
      </div>
      <div className="flex flex-col gap-2 lg:col-span-2">
        <SecurityKeyStepCard step={1} status={keyStep > 0 ? "done" : "active"} onAction={() => setKeyStep(1)} />
        <SecurityKeyStepCard step={2} title="Name your key" description="Give this key a label so you recognize it later." status={keyStep > 1 ? "done" : keyStep === 1 ? "active" : "pending"} actionLabel="Save name" onAction={() => setKeyStep(2)} />
        <SecurityKeyStepCard step={3} title="All set" status={keyStep === 2 ? "active" : "pending"} actionLabel="Finish" onAction={() => {}} />
      </div>
    </div>
  );
}
