"use client";

import * as React from "react";
import { LabGrid } from "@/components/catalog/lab-grid";
import { CAROUSEL_FAMILY } from "@/components/catalog/CarouselFamily";

export default function Page() {
  return (
    <React.Suspense fallback={null}>
      <LabGrid title="Carousels" note="Ten variants, each with its own mechanic." items={CAROUSEL_FAMILY as any} />
    </React.Suspense>
  );
}
