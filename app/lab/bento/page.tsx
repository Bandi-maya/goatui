"use client";

import * as React from "react";
import { LabGrid } from "@/components/catalog/lab-grid";
import { BENTO_FAMILY } from "@/components/catalog/BentoFamily";

export default function Page() {
  return (
    <React.Suspense fallback={null}>
      <LabGrid title="Bento grids" note="Seven bento layouts." items={BENTO_FAMILY as any} />
    </React.Suspense>
  );
}
